+++
title = "Why SQLite Breaks Under Concurrent Writes (and How Sharding Fixes It)"
description = "An investigation into SQLITE_BUSY errors, what connection pooling can and cannot do, and how intra-node sharding eliminates write contention."
date = 2026-12-08
[taxonomies]
tags = ["sqlite", "databases", "systems", "concurrency"]
+++

I recently spent a few days instrumenting a C++ HTTP server backed by SQLite, deliberately pushing it to failure under concurrent load. This post documents what I found, the experiments I ran, and the architecture that resolved it.

## The setup

A multi-threaded HTTP server with two tables — `requests` and `mvp_data`. Every `POST /requests` call writes to both tables atomically:

```sql
BEGIN IMMEDIATE;
INSERT INTO requests ...;
INSERT INTO mvp_data ...;
COMMIT;
```

SQLite in WAL mode, `busy_timeout = 0` (fail immediately, don't retry).

## The problem

Under 32 concurrent workers, 100% of writes failed with:

```
SQLITE_BUSY: database is locked
```

90,682 errors in 10 seconds.

## Why this happens

SQLite implements locking at the **file level**, not at the row or table level. Only one writer can hold the write lock at any point in time. When a connection issues `BEGIN IMMEDIATE`, it reserves the entire file. Any other connection attempting to write simultaneously gets `SQLITE_BUSY` immediately.

This is by design. SQLite optimises for simplicity and correctness over concurrent write throughput. It is not a bug.

## The experiments

### Experiment 1 — shared connection + mutex

One `sqlite3*` connection, one `std::mutex` held around every write. Result: zero errors, ~8,000 req/s.

It looked healthy. It wasn't — the mutex was serialising all writes before they reached SQLite. SQLite never saw concurrent access. The throughput ceiling was the mutex, invisible in any metric.

### Experiment 2 — per-request connections, no mutex

Each handler opens a new connection, writes, closes it. No serialisation. Result: 100% errors. All 32 connections raced for the write lock simultaneously.

### Experiment 3 — connection pool, no mutex

Pre-open 20 connections in a pool. Handlers borrow a connection, write, return it. No mutex. Result: same errors.

A connection pool helps reads (multiple readers are allowed in WAL mode) and reduces open/close overhead. It does not change the fundamental constraint — only one writer per file. Having 20 pooled connections race for the write lock is identical to 20 per-request connections doing the same thing. The file descriptor limit is irrelevant. More connections mean more contention, not less.

| Scenario | Helps writes? |
|---|---|
| Connection pool | No |
| Larger fd limit | No |
| More threads | No |
| Separate files | **Yes** |

## The solution — intra-node sharding

Split one database file into N shard files. Route each request to a shard based on a hash of `request_id`. Put one mutex per shard in a router layer.

```
hash(request_id) % 8  →  shard_3.db
                             ↑
                         mutex_3  (only threads hitting shard 3 contend here)
```

Eight independent write streams instead of one. The SQLite constraint — one writer per file — never changes. We just have eight files.

```cpp
class ShardRouter {
    static constexpr int NUM_SHARDS = 8;
    std::vector<std::unique_ptr<Database>> shards_;
    std::mutex mu_[NUM_SHARDS];

    int shardIndex(const std::string& id) const {
        return std::hash<std::string>{}(id) % NUM_SHARDS;
    }
public:
    void insertRequestWithMvp(const Request& r, const MvpData& m) {
        int idx = shardIndex(r.request_id);
        std::lock_guard<std::mutex> lk(mu_[idx]);
        shards_[idx]->insertRequestWithMvp(r, m);
    }
};
```

The `Database` class has no mutex. The router owns all serialisation. The same `request_id` always routes to the same shard, so both `requests` and `mvp_data` rows for a request land in the same file — the foreign key constraint holds.

## Results

| | Before | After |
|---|---|---|
| SQLITE_BUSY errors | 100% | ~0% |
| Concurrent writers | 1 | 8 |
| Vacuum impact | Locks entire DB | Locks 1 shard at a time |
| Schema change | — | None |

Write throughput scales linearly with shard count until disk I/O saturates. On a modern SSD with WAL mode, a single SQLite file handles ~5–10k writes/sec. Eight shards gives you ~40–80k writes/sec — enough for most workloads before you need to reconsider the storage engine entirely.

## A note on vacuum

Any VACUUM variant in SQLite requires at minimum a brief exclusive lock on the entire file. There is no row-level MVCC, so page reorganisation cannot be concurrent. PostgreSQL's VACUUM is concurrent because dead rows are already invisible to live readers under MVCC — no exclusive lock needed.

For insert-only workloads (no deletes or updates), this is irrelevant — the freelist stays at zero. For workloads with deletes, sharding helps here too: vacuum one shard while the other seven continue serving writes.

## Trade-offs

Sharding is not free:

- **Cross-shard reads** — `GET /requests` must query all shards and merge. Fine for infrequent reads; a bottleneck if reads are as hot as writes.
- **Hot shards** — uneven `request_id` distribution concentrates load on one shard. Random UUIDs distribute uniformly with `std::hash`.
- **Static shard count** — changing N requires rewriting all data. Powers of two make future doubling easier.

## Takeaway

SQLite's single-writer constraint is not something you configure away. Connection pooling, larger fd limits, and more threads all fail to address it. The correct solution is to distribute writes across independent files, with application-level routing that keeps related rows co-located.

For many workloads, SQLite with intra-node sharding is a genuinely competitive storage engine — operationally simple, no separate server process, predictable performance, and far more capacity than it gets credit for.
