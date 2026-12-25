-- CampusStore Assignment 7: Seed Campus Catalogue
-- Run in Supabase SQL Editor after database/schema.sql.
-- Resolves category_id dynamically by category name (never assumes sequential IDs).
-- Uses ON CONFLICT (name) DO NOTHING on category so re-running category inserts is safe.

-- 1. Seed 6 campus categories
INSERT INTO public.category (name, image)
VALUES
  (
    'Stationery & Notes',
    'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=400&q=80'
  ),
  (
    'Study Gear',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80'
  ),
  (
    'Dorm Snacks',
    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80'
  ),
  (
    'Bottles & Mugs',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80'
  ),
  (
    'Room Essentials',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80'
  ),
  (
    'Lab & Calculators',
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=400&q=80'
  )
ON CONFLICT (name) DO NOTHING;

-- 2. Seed 16 distinct campus products (includes odd-count categories of 3 items
--    and items priced below ₹100 for query exercises).
INSERT INTO public.products (name, image, quantity, price, category_id)
SELECT v.name, v.image, v.quantity, v.price, c.id
FROM (
  VALUES
    -- Stationery & Notes (3 products - odd count)
    (
      'Stationery & Notes',
      'A4 Spiral Ruled Notebook Set',
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=400&q=80',
      'Pack of 3 (200 pages each)',
      180.00
    ),
    (
      'Stationery & Notes',
      'Smooth Gel Pens & Pastel Highlighters',
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=400&q=80',
      '10-piece combo',
      145.00
    ),
    (
      'Stationery & Notes',
      'Sticky Notes & Index Tabs Pack',
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=400&q=80',
      '400 sheets assorted',
      75.00
    ),

    -- Study Gear (3 products - odd count)
    (
      'Study Gear',
      'Foldable Aluminum Laptop Stand',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80',
      '1 unit + travel pouch',
      699.00
    ),
    (
      'Study Gear',
      'Rechargeable LED Clip-On Desk Lamp',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80',
      '1 lamp + USB-C cable',
      499.00
    ),
    (
      'Study Gear',
      'Braided USB-C Fast Charging Cable',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
      '1.5 m cable',
      199.00
    ),

    -- Dorm Snacks (3 products - odd count)
    (
      'Dorm Snacks',
      'Roasted Almonds & Trail Mix',
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=400&q=80',
      '200 g resealable pack',
      160.00
    ),
    (
      'Dorm Snacks',
      'Classic Instant Cup Noodles',
      'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=400&q=80',
      'Pack of 3 cups (70 g each)',
      135.00
    ),
    (
      'Dorm Snacks',
      'Dark Chocolate Oat Energy Bar',
      'https://images.unsplash.com/photo-1622484211148-716598e04417?auto=format&fit=crop&w=400&q=80',
      '2 bars (45 g each)',
      85.00
    ),

    -- Bottles & Mugs (3 products - odd count)
    (
      'Bottles & Mugs',
      'Insulated Stainless Steel Flask',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80',
      '750 ml',
      549.00
    ),
    (
      'Bottles & Mugs',
      'Spill-Proof Travel Coffee Mug',
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=400&q=80',
      '350 ml',
      399.00
    ),
    (
      'Bottles & Mugs',
      'BPA-Free Tritan Gym Sipper',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=400&q=80',
      '1000 ml',
      249.00
    ),

    -- Room Essentials (2 products)
    (
      'Room Essentials',
      '4-Socket Surge Protector Extension Board',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80',
      '2 m cord',
      449.00
    ),
    (
      'Room Essentials',
      'Foldable Fabric Desk & Closet Organizer',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
      'Set of 2 bins',
      329.00
    ),

    -- Lab & Calculators (2 products)
    (
      'Lab & Calculators',
      '240-Function Scientific Calculator',
      'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=400&q=80',
      '1 unit + slide cover',
      799.00
    ),
    (
      'Lab & Calculators',
      'Cotton Lab Coat & Safety Goggles Kit',
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=400&q=80',
      '1 coat + 1 pair goggles',
      599.00
    )
) AS v(category_name, name, image, quantity, price)
JOIN public.category AS c
  ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1
  FROM public.products AS p
  WHERE p.name = v.name AND p.category_id = c.id
);

-- Note: To demonstrate one manual Table Editor insertion without duplicating rows,
-- add one extra product (e.g., 'Correction Tape & Eraser Duo' under 'Stationery & Notes')
-- directly in the Supabase Table Editor UI after running this batch seed.
