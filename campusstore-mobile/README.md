# CampusStore Mobile

A progressive React Native (Expo + TypeScript) campus essentials browsing app backed by Supabase/PostgreSQL.

## Architecture & Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false]
 │    ├── index.tsx   (Home: header, controlled search preview, live Supabase category grid)
 │    └── explore.tsx (Explore tab)
 └── category/[id].tsx (Dynamic category detail: Promise.all + maybeSingle + 2-col FlatList)
```

## Folder Tree

```text
campusstore-mobile/
  database/
    schema.sql
    seed.sql
    queries.sql
    permissions.sql
  utils/
    supabase.ts
  src/
    app/
      _layout.tsx
      (tabs)/
        _layout.tsx
        index.tsx
        explore.tsx
      category/
        [id].tsx
      cart.tsx
    components/
      CartItemRow.tsx
      CategoryCard.tsx
      FloatingCartBar.tsx
      ProductCard.tsx
    context/
      CartContext.tsx
    types/
      cart.ts
      category.ts
      product.ts
  .env.example
  .gitignore
  README.md
```

## TypeScript Models

```ts
// src/types/category.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/types/product.ts
export type Product = {
  id: string;
  category_id: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Database Schema & Security Model (Assignments 6–8)

- **One-to-many relationship (`category` 1 -> N `products`)**:
  - `public.products.category_id` is a `NOT NULL` foreign key referencing `public.category(id)` with `ON DELETE RESTRICT`, preventing orphan products or deleting a referenced category.
  - `products.price` is `NUMERIC(10, 2) NOT NULL CHECK (price >= 0)`.
- **Three layers of protection**:
  1. **Table exposure (Data API)**: Exposes `public.category` and `public.products` over HTTP.
  2. **Operation privileges (`GRANT` / `REVOKE`)**: `anon` and `authenticated` have `SELECT` only; `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE` are revoked.
  3. **Row Level Security (`RLS`)**: Enabled on both tables with read-only `FOR SELECT` policies (`database/permissions.sql`).
- **Environment variables**:
  - Copy `.env.example` to `.env` and fill in your project URL and **publishable** key (`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY`).
  - Never commit `.env`, database passwords, or `service_role`/secret keys.

## Milestone History

- **Assignment 1 — Foundation**: Static `CampusStore` Home screen with `SafeAreaView`, Flexbox header, uncontrolled search `TextInput`, and `ScrollView` intro.
- **Assignment 2 — Interactive Home + Categories**: Controlled `searchQuery` with Clear button and `"Searching for: ..."` preview, `CategoryCard.tsx`, and 2-column `flexWrap` grid.
- **Assignment 3 — Category Navigation**: Root `Stack` + `(tabs)` layout, `useRouter().push('/category/[id]')`, `useLocalSearchParams`, and `"Category not found"` fallback.
- **Assignment 4 — Product Data + Reusable Cards**: `ProductCard.tsx`, `category_id` filtering, `₹` price formatting, and `"Cart Coming Soon"` `Alert`.
- **Assignment 5 — Complete Browsing Experience**: Two-column `FlatList` (`numColumns={2}`, `columnWrapperStyle`, `keyExtractor`, `ListHeaderComponent`, `ListEmptyComponent`).
- **Assignment 6 — Build the CampusStore Database**: `database/schema.sql`, `.env.example`, and `.gitignore` protection for `.env`.
- **Assignment 7 — Seed and Query a Real Campus Catalogue**: `database/seed.sql` (6 categories, 16 products) and `database/queries.sql`.
- **Assignment 8 — Secure and Test the CampusStore Data API**: `database/permissions.sql` and Postman read/denied-write verification.
- **Assignment 9 — Connect Expo and Load Live Categories**: `@supabase/supabase-js`, `utils/supabase.ts`, `src/types/category.ts`, and live `HomeScreen` fetch with loading/error/empty states.
- **Assignment 10 — Complete the Live Product Catalogue**: `src/types/product.ts` (`category_id`), `Promise.all` + `maybeSingle` live queries in `category/[id].tsx`, layout-only empty grid cell for odd product counts, and removal of all local mock data files.
- **Assignment 11 — Build a Shared Cart Foundation**: Added `src/types/cart.ts` (`CartItem`), `src/context/CartContext.tsx` (`CartProvider`, `useCart`, `addToCart`, `getProductCount`), wrapped root `Stack` in `src/app/_layout.tsx`, replaced the `ADD` alert with `addToCart`, and added temporary visible cart counts on `HomeScreen`, `CategoryDetailScreen`, and `ProductCard`.
- **Assignment 12 — Make ADD Become a Quantity Selector**: Added immutable `decrementQuantity(productId)` (removes row at zero, no-op for unknown IDs) in `CartContext.tsx` and updated `ProductCard.tsx` to render `ADD` when count is 0 or an accessible `− / count / +` stepper when count > 0.
- **Assignment 13 — Build the Floating Cart Summary**: Derived `totalAmount` in `CartContext.tsx`, created `src/components/FloatingCartBar.tsx` (hidden when empty, formatted to 2 decimal places, navigates to `/cart`), added placeholder `src/app/cart.tsx`, and mounted the bar on `HomeScreen` and `CategoryDetailScreen` with reserved bottom padding.
- **Assignment 14 — Build an Interactive Cart Screen**: Added `removeFromCart(productId)` and `clearCart()` in `CartContext.tsx`, created `src/components/CartItemRow.tsx`, and replaced `src/app/cart.tsx` with a `FlatList` of unique cart rows, line totals, confirmation-gated **Clear Cart**, footer totals, and a **Start Shopping** empty state.
- **Assignment 15 — Complete and Harden the Shopping Flow**: Audited accessibility labels, list keys, safe-area spacing, and odd/even grids; fixed Stack history accumulation on **Start Shopping** (`router.dismissAll()` before `replace('/')`), added a `Number.isFinite` guard on derived `totalAmount`, and documented state contracts and regression results.

## Cart State Architecture (Assignments 11–15)

- **Single Provider**: `CartProvider` wraps the root `Stack` once in `src/app/_layout.tsx`, keeping basket state shared across `HomeScreen`, `CategoryDetailScreen`, `FloatingCartBar`, and `CartScreen`.
- **State Shape**: `cartItems: CartItem[]`, where each `CartItem` is `{ product: Product; count: number }`.
  - **Package quantity vs. selected count**: `product.quantity` (e.g., `"750 ml"`, `"Pack of 3"`) describes the store package size; `CartItem.count` tracks how many units the shopper has added to the basket.
- **Action Contracts**:
  - `addToCart(product: Product)`: Functional `setCartItems` update; appends `{ product, count: 1 }` if `product.id` is not present, or increments `count` immutably.
  - `decrementQuantity(productId: string)`: Functional update; decrements `count` by 1 and removes the row via `filter` when `count` reaches 0 (no-op for unknown IDs).
  - `removeFromCart(productId: string)`: Filters out the matching `product.id` row.
  - `clearCart()`: Resets `cartItems` to `[]` after user confirmation.
  - `getProductCount(productId: string)`: Returns the matching `count` or `0`.
- **Derived Totals (Never Stored in State)**:
  - `totalItems`: `cartItems.reduce((sum, item) => sum + item.count, 0)`
  - `totalAmount`: `cartItems.reduce((sum, item) => sum + unitPrice * item.count, 0)` (formatted with `.toFixed(2)`).
- **In-Memory Lifecycle**: The cart lives in React `useState` inside `CartProvider` with no `AsyncStorage` or database writes, so a full app reload/cold restart resets the cart to `[]` while leaving Supabase catalogue rows untouched.

## Regression Matrix (Assignment 15)

| Scenario | Expected Behavior | Status |
| --- | --- | --- |
| Add across 2+ categories | `ProductCard`, `CartContext`, `FloatingCartBar`, and `CartScreen` show matching counts & `₹XX.XX` totals | Verified |
| Rapid `+` / `−` taps | Functional updates preserve every tap; `0` removes row and restores `ADD` | Verified |
| Remove row & Clear Cart | `Remove` deletes only target row; `Cancel` on Clear keeps basket; `Confirm` empties cart & hides bar | Verified |
| Start Shopping from Cart | `dismissAll()` + `replace('/')` returns cleanly to root Home without duplicate Stack history | Fixed & Verified |
| Odd & even category grids | Odd-count categories keep half-width cards via layout-only `EmptyGridCell`; header shows real count | Verified |
| Empty / 404 / network error | Distinct messages for valid empty category, `/category/999`, and missing `.env` / failed fetch | Verified |
| Cold restart | In-memory cart resets to empty; Supabase catalogue data remains unchanged | Verified |

## Test Scenarios
1. **Live categories & products**: Open **Home**, tap any category (e.g., an odd-count category with 3 items), and verify all matching products render in equal-width 2-column cards without stretching the last card.
2. **Real-time DB updates**: Edit a product's name or price (or insert a new product) in Supabase Table Editor, reopen the category, and verify the update appears without editing source files.
3. **Empty category vs. invalid ID**: Open a valid category with 0 products (`"No products yet"`) vs. `/category/999` (`"Category not found"`) vs. non-numeric `/category/abc` (`"Category not found"`).
4. **Error handling**: Temporarily clear `.env` and restart Expo -> readable config error renders without crashing.
5. **Regression**: Verify **ADD** `"Cart Coming Soon"` alert, **Home** search preview + **Clear**, **Explore** tab, and **Back** navigation.
6. **Image URL note**: External Unsplash image URLs require internet access on the device/emulator; `CategoryCard`, `ProductCard`, and `category/[id].tsx` include accessible initial-letter fallbacks if an image fails to load.


## Run Locally
```bash
cd campusstore-mobile
cp .env.example .env
# Fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY in .env
npm install
npx expo start -c
```
Open in **Expo Go** (scan QR code), press `a` for Android emulator, `i` for iOS simulator, or `w` for web.
