# ivoryApp — Quick start (CLI, not Expo) 

**Short:** This repository is a React Native project using the React Native CLI (not Expo). It was created with `@react-native-community/cli` and is intended to be run with the native toolchain (Xcode / Android SDK).

---

## Key versions

- **React Native:** 0.83.1
- **React:** 19.2.0
- **React Native CLI:** @react-native-community/cli 20.0.0
- **Node:** >= 20 (see `engines` in `package.json`)

> These versions are the ones the project was developed/tested with — the app may build on other compatible versions, but Node 20+ is recommended.

---

## Prerequisites

- Node.js (>= 20)
- Yarn or npm
- Java JDK (11+ recommended) and Android SDK (for Android builds)
- Xcode (for iOS builds, macOS only)
- CocoaPods (for iOS): install via `gem install cocoapods` or use Bundler with `bundle`/`bundle exec` if preferred
( Not tested on IOS by me )

---

## Minimal setup & run (macOS / Linux / Windows)

1. Clone the repo and open it:

```sh
git clone <repo-url>
cd ivoryApp
```

2. Install JS dependencies:

```sh
# Yarn (recommended)
yarn install

# or npm
npm install
```

3. iOS only (macOS) : ( not tested by me ):

```sh
cd ios
# if using Bundler (recommended):
bundle install
bundle exec pod install
# or without Bundler:
pod install
cd ..
```

4. Start Metro (JS bundler):

```sh
# background terminal
yarn start
# or
npm start
```

5. Run the app:

```sh
# Android (emulator/device)
yarn android

# iOS (Simulator) — macOS only
yarn ios
```

> Make sure an Android emulator is running (or a device is connected with USB debugging enabled) before running `yarn android`.

---

## Helpful scripts

- `yarn android` — build & run on Android
- `yarn ios` — build & run on iOS (macOS)
- `yarn start` — start Metro
- `yarn test` — run Jest tests

---

## Technical decisions (short, high-level)

- **Project structure (feature-first):** Screens, Components, hooks, and Socket live in dedicated folders to keep features isolated and easy to extend. This makes code reviews, testing, and onboarding faster.

- **TypeScript:** Chosen for type-safety and clearer API boundaries. We extend `@react-native/typescript-config` so you get sensible defaults while keeping room for stricter rules as the project grows.

- **Navigation:** `@react-navigation/bottom-tabs` is used for predictable, native-like tab navigation across platforms with minimal native setup.

- **Data fetching & pagination:** For small lists we use simple page-based loads; for large/real-time lists we recommend and plan for **cursor-based pagination** (better for consistency, fewer duplicates, and efficient infinite-scrolling behavior in mobile environments).

- **Realtime / Notifications:** A lightweight `SocketService` + `useSocket` hook (WebSocket) provides on-demand connection handling and simple event callbacks — this keeps the UI reactive without coupling components to socket internals.

- **Search & input UX:** `useDebouncedValue` reduces network calls and re-renders for text inputs (e.g., search), improving perceived performance and battery life on mobile devices.

- **State strategy:** Start with component-local state + hooks for simplicity. If the app scales, add a small global store (Zustand/Redux) only where needed to avoid unnecessary complexity.

- **Performance:** Prefer small presentational components, memoization (`React.memo`, `useCallback`), and minimizing cross-bridge work; avoid heavyweight libraries unless justified by scale.

- **Testing & quality:** Jest is configured for unit tests, and ESLint/Prettier are set up for consistent style. Add lightweight CI checks (lint + test) to protect main branches.

- **Native-first (CLI):** Using the React Native CLI (not Expo) to retain full control over native modules and native build tweaks when required.


> If you'd like, I can expand any of these bullets into a short DESIGN.md that contains concrete patterns, examples (cursor pagination API, example reducer/store, or Socket event map) for contributors to follow. Which one should I expand first?

