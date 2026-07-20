# Product Catalog Polyglot Persistence

## Overview
This repository demonstrates a polyglot persistence architecture for a product catalog using MongoDB, Redis, and PostgreSQL with pgvector.

## Repository Structure
- mongodb/ - MongoDB seed data, product filters, and aggregation pipeline
- redis/ - Redis cache, leaderboard, and pub/sub command files
- pgvector/ - SQL scripts for enabling pgvector and running semantic search
- docs/ - Documentation for architecture, results, and reflection

## Setup Instructions
1. Start MongoDB and create a database named shop.
2. Run the seed script:
   `mongosh shop mongodb/products_seed.js`
3. Run the filter script:
   `mongosh shop mongodb/product_filters.js`
4. Run the aggregation script:
   `mongosh shop mongodb/aggregation_pipeline.js`
5. Start Redis and run the commands in redis/cache_commands.txt, redis/leaderboard_commands.txt, and redis/pubsub_commands.txt.
6. Start PostgreSQL and execute the SQL files in pgvector/.

## Commands
- MongoDB: `mongosh shop mongodb/products_seed.js`
- Redis: `redis-cli < redis/cache_commands.txt`
- PostgreSQL: `psql -f pgvector/pgvector_setup.sql`

## Notes
This project is intended as a lab-style demonstration of how MongoDB, Redis, and PostgreSQL can work together in one application.
