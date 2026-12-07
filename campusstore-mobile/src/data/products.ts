export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery & Notes
  {
    id: 'prod-1',
    categoryId: 'stationery',
    name: 'A4 Spiral Ruled Notebook Set',
    price: 180,
    quantity: 'Pack of 3 (200 pages each)',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-2',
    categoryId: 'stationery',
    name: 'Smooth Gel Pens & Pastel Highlighters',
    price: 145,
    quantity: '10-piece combo',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=400&q=80',
  },

  // Study Gear
  {
    id: 'prod-3',
    categoryId: 'study-gear',
    name: 'Foldable Aluminum Laptop Stand',
    price: 699,
    quantity: '1 unit + pouch',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-4',
    categoryId: 'study-gear',
    name: 'Rechargeable LED Clip-On Desk Lamp',
    price: 499,
    quantity: '1 lamp + USB-C cable',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80',
  },

  // Dorm Snacks
  {
    id: 'prod-5',
    categoryId: 'snacks',
    name: 'Roasted Almonds & Trail Mix',
    price: 160,
    quantity: '200 g resealable pack',
    image:
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-6',
    categoryId: 'snacks',
    name: 'Classic Instant Cup Noodles',
    price: 135,
    quantity: 'Pack of 3 cups (70 g each)',
    image:
      'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=400&q=80',
  },

  // Bottles & Mugs
  {
    id: 'prod-7',
    categoryId: 'bottles',
    name: 'Insulated Stainless Steel Flask',
    price: 549,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-8',
    categoryId: 'bottles',
    name: 'Spill-Proof Travel Coffee Mug',
    price: 399,
    quantity: '350 ml',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=400&q=80',
  },

  // Room Essentials
  {
    id: 'prod-9',
    categoryId: 'room',
    name: '4-Socket Surge Protector Extension Board',
    price: 449,
    quantity: '2 m cord',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-10',
    categoryId: 'room',
    name: 'Foldable Fabric Desk & Closet Organizer',
    price: 329,
    quantity: 'Set of 2 bins',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
  },

  // Lab & Calculators
  {
    id: 'prod-11',
    categoryId: 'lab',
    name: '240-Function Scientific Calculator',
    price: 799,
    quantity: '1 unit + slide cover',
    image:
      'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'prod-12',
    categoryId: 'lab',
    name: 'Cotton Lab Coat & Safety Goggles Kit',
    price: 599,
    quantity: '1 coat + 1 pair goggles',
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=400&q=80',
  },
];
