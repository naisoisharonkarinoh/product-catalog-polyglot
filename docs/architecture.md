# Architecture Overview

This project uses a polyglot persistence approach with three complementary databases:

- MongoDB stores the product catalog, including flexible document fields such as categories, tags, and nested ratings.
- Redis provides fast in-memory caching and leaderboard capabilities for frequently accessed data.
- PostgreSQL with pgvector supports semantic similarity search over product embeddings.

## Why MongoDB was chosen
MongoDB is well suited for product catalogs because it stores JSON-like documents and handles semi-structured data naturally. Product records can evolve without requiring a rigid schema.

## Why Redis was chosen
Redis is ideal for caching and ranking because it offers in-memory operations with extremely low latency. It is helpful for quickly reading counts, ranking products by price, and distributing real-time notifications.

## Why pgvector was chosen
pgvector enables semantic search by storing embeddings in PostgreSQL and comparing vectors using cosine distance. This makes it possible to find products that are conceptually similar, not just textually matched.

## How the systems work together
MongoDB holds the primary catalog, Redis accelerates access and ranking, and pgvector supports vector similarity search. Together, they allow the application to serve traditional catalog queries, fast cached reads, and semantic recommendations.

```text
Client
  |
  +--> MongoDB (product catalog)
  |
  +--> Redis (cache + leaderboard + pub/sub)
  |
  +--> PostgreSQL + pgvector (semantic search)
```
