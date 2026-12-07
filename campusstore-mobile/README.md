# CampusStore Mobile

A progressive React Native (Expo + TypeScript) campus essentials browsing app.

## Assignment 1 — Foundation: CampusStore Home

### Summary of Changes
- Scaffolded the `campusstore-mobile` Expo TypeScript project with Expo Router.
- Built the static Home screen in `src/app/index.tsx` using core React Native primitives (`View`, `Text`, `ScrollView`, `TextInput`, `StyleSheet`) and `SafeAreaView`.
- Added a dark-navy header with a horizontal Flexbox row (`flexDirection: 'row'`) displaying the **CampusStore** title, tagline (`"Ready for your next class"`), and campus location badge (`"North Quad"`).
- Added an uncontrolled search `TextInput` with an informative placeholder.
- Added a `ScrollView` containing a campus essentials overview card and the **"Shop by Category"** section with introductory text.

## Assignment 2 — Interactive Home + Data-Driven Categories

### Summary of Changes
- Added `src/data/categories.ts` exporting the `Category` type (`id`, `name`, `image`) and 6 campus categories.
- Added `src/components/CategoryCard.tsx` accepting `category: Category` and `onPress: (category: Category) => void`, with an accessible `Pressable`, remote `Image`, and fallback initial badge if an image fails to load.
- Extended `src/app/index.tsx` with controlled `searchQuery` state (`useState`), a conditional **Clear** button, a `"Searching for: ..."` preview when `searchQuery.trim()` is non-empty, a 2-column `flexWrap` grid rendered via `categories.map`, and an `Alert.alert` on category tap.

## Assignment 3 — Category Navigation

### Summary of Changes
- Updated `src/app/_layout.tsx` to use Expo Router `Stack` with `(tabs)` and `category/[id]`.
- Moved tab screens into `src/app/(tabs)/` (`_layout.tsx`, `index.tsx`, `explore.tsx`), preserving `AppTabs` (Home and Explore).
- Created `src/app/category/[id].tsx` using `useLocalSearchParams`, `categories.find`, `Stack.Screen` title (`category?.name ?? 'Category'`), a `"Products coming next"` placeholder, and a `"Category not found"` fallback view for unknown IDs.
- Updated `src/app/(tabs)/index.tsx` to navigate via `useRouter().push({ pathname: '/category/[id]', params: { id: category.id } })`.

## Assignment 4 — Product Data and Reusable Cards

### Summary of Changes
- Added `src/data/products.ts` exporting the `Product` type (`id`, `categoryId`, `name`, `price`, `quantity`, `image`) and 12 campus products (2 per category across all 6 categories).
- Added `src/components/ProductCard.tsx` accepting `product: Product` and `onAdd: (product: Product) => void`, displaying a 2-line max product name, image with fallback, pack size/quantity, `₹` price, and an `ADD` `Pressable`.
- Updated `src/app/category/[id].tsx` to filter `products` by `categoryId`, render `ProductCard`s inside a `ScrollView` with stable `product.id` keys, trigger a product-specific `"Cart Coming Soon"` `Alert` on `ADD`, and preserve `"Category not found"` handling for unknown IDs.

### Run Locally
```bash
cd campusstore-mobile
npx expo start
```
Then open in **Expo Go** (scan the QR code), press `a` for Android emulator, `i` for iOS simulator, or `w` for web.
