CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS product_vectors (
    id SERIAL PRIMARY KEY,
    product_name TEXT NOT NULL,
    embedding VECTOR(3) NOT NULL
);

INSERT INTO product_vectors (product_name, embedding)
VALUES
    ('Laptop', '[0.90, 0.10, 0.05]'),
    ('Wireless Mouse', '[0.70, 0.20, 0.10]'),
    ('Coffee Maker', '[0.30, 0.80, 0.20]'),
    ('Novel', '[0.20, 0.10, 0.90]');
