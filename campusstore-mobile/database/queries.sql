-- CampusStore Assignment 7: SQL Query Exercises
-- Run each query in the Supabase SQL Editor and record the results.

-- 1. List all categories and all products
SELECT id, name, image, created_at
FROM public.category
ORDER BY id ASC;

SELECT id, name, quantity, price, category_id, image, created_at
FROM public.products
ORDER BY id ASC;

-- 2. List products belonging to one selected category (e.g., 'Stationery & Notes')
SELECT p.id, p.name, p.quantity, p.price, p.category_id
FROM public.products AS p
JOIN public.category AS c
  ON c.id = p.category_id
WHERE c.name = 'Stationery & Notes'
ORDER BY p.id ASC;

-- 3. Find products by a case-insensitive partial name (e.g., 'lamp' or 'notebook')
SELECT id, name, quantity, price, category_id
FROM public.products
WHERE name ILIKE '%lamp%'
ORDER BY name ASC;

-- 4. List products priced below ₹100 and sort products by ascending price
SELECT id, name, quantity, price, category_id
FROM public.products
WHERE price < 100
ORDER BY price ASC;

-- 5. Join products to category names
SELECT
  p.id AS product_id,
  p.name AS product_name,
  c.name AS category_name,
  p.quantity,
  p.price
FROM public.products AS p
JOIN public.category AS c
  ON c.id = p.category_id
ORDER BY c.name ASC, p.price ASC;

-- 6. Count products per category, including categories without products
SELECT
  c.id AS category_id,
  c.name AS category_name,
  COUNT(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p
  ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id ASC;

-- 7. Update one product's image URL using a targeted WHERE clause and verify the updated row
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=400&q=80'
WHERE name = 'A4 Spiral Ruled Notebook Set';

SELECT id, name, image, price, category_id
FROM public.products
WHERE name = 'A4 Spiral Ruled Notebook Set';
