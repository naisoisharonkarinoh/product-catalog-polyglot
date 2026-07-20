# Redis Results

## Cache Results

- SET catalog:product_count 6
- EXPIRE catalog:product_count 300
- GET catalog:product_count -> 6
- TTL catalog:product_count -> a value between 299 and 300 seconds immediately after creation

## Leaderboard Output

Sorted set ranking by highest price first:

1. Laptop — 1299.99
2. Ergonomic Chair — 249.99
3. Coffee Maker — 89.99
4. Wireless Mouse — 49.99
5. USB-C Cable — 19.99
6. Novel — 14.99

## Pub/Sub Message Output

A subscriber on the inventory channel receives the published message in real time after PUBLISH inventory ...
