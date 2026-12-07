# CampusStore Mobile

A progressive React Native (Expo + TypeScript) campus essentials browsing app.

## Assignment 1 — Foundation: CampusStore Home

### Summary of Changes
- Scaffolded the `campusstore-mobile` Expo TypeScript project with Expo Router.
- Built the static Home screen in `src/app/index.tsx` using core React Native primitives (`View`, `Text`, `ScrollView`, `TextInput`, `StyleSheet`) and `SafeAreaView`.
- Added a dark-navy header with a horizontal Flexbox row (`flexDirection: 'row'`) displaying the **CampusStore** title, tagline (`"Ready for your next class"`), and campus location badge (`"North Quad"`).
- Added an uncontrolled search `TextInput` with an informative placeholder.
- Added a `ScrollView` containing a campus essentials overview card and the **"Shop by Category"** section with introductory text.

### Run Locally
```bash
cd campusstore-mobile
npx expo start
```
Then open in **Expo Go** (scan the QR code), press `a` for Android emulator, `i` for iOS simulator, or `w` for web.
