# CampusStore Mobile

A progressive React Native (Expo + TypeScript) campus essentials browsing app.

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false]
 │    ├── index.tsx   (Home: header, controlled search preview, 2-col category grid)
 │    └── explore.tsx (Explore tab)
 └── category/[id].tsx (Dynamic category detail: 2-col FlatList, empty & 404 states)
```

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript Models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Milestone History

- **Assignment 1 — Foundation**: Static `CampusStore` Home screen with `SafeAreaView`, Flexbox header, uncontrolled search `TextInput`, and `ScrollView` intro.
- **Assignment 2 — Interactive Home + Categories**: Controlled `searchQuery` with conditional Clear button and `"Searching for: ..."` preview, `categories.ts`, `CategoryCard.tsx`, and 2-column `flexWrap` grid.
- **Assignment 3 — Category Navigation**: Root `Stack` + `(tabs)` layout, `useRouter().push('/category/[id]')`, `useLocalSearchParams`, `categories.find`, and `"Category not found"` fallback.
- **Assignment 4 — Product Data + Reusable Cards**: `products.ts` (12 items across 6 categories), `ProductCard.tsx`, `categoryId` filtering, `₹` price formatting, and `"Cart Coming Soon"` `Alert`.
- **Assignment 5 — Complete Browsing Experience**: Replaced `ScrollView` + `map` on `category/[id].tsx` with a 2-column `FlatList` (`numColumns={2}`, `columnWrapperStyle`, `keyExtractor`, `ListHeaderComponent`, `ListEmptyComponent`) and distinct `"Category not found"` handling.

## Test Scenarios
1. **Home search & preview**: Type `"lamp"` -> `"Searching for: lamp"` appears and **Clear** resets it; spaces-only hides the preview.
2. **Category navigation & 2-column FlatList**: Tap any category -> header title updates, 2-column `ProductCard` grid renders only that category's items.
3. **ADD alert**: Tap **ADD** on a product -> `"Cart Coming Soon"` alert shows the product name and `₹` price.
4. **Empty category state**: Temporarily filter `categoryProducts` to `[]` (or add a category with 0 products) -> `ListEmptyComponent` renders `"No products yet"`.
5. **Invalid category route**: Navigate to `/category/999` -> renders `"Category not found"` with `"Back to Home"` button.
6. **Tabs & Back**: Switch between **Home** and **Explore** tabs and navigate back from `category/[id]` cleanly.

## Screenshots
- Add 2 screenshots of the running app here before submission.

## Run Locally
```bash
cd campusstore-mobile
npx expo start -c
```
Open in **Expo Go** (scan QR code), press `a` for Android emulator, `i` for iOS simulator, or `w` for web.
