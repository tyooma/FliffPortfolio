# Fliff Portfolio Tracker

React Native implementation of the Fliff frontend take-home challenge.

The app renders a generated portfolio dataset, updates prices on an interval,
supports high-performance paginated scrolling, filters assets by type and
performance, sorts by name and DPC, and exposes an asset detail screen with a
similar-assets section.

## Tech Stack

- React Native CLI
- TypeScript
- React Navigation
- Jest and `@testing-library/react-native`

## Architecture

The implementation is split by responsibility:

- `App.tsx` owns the asset list, live price ticker, and the React Navigation
  native stack.
- `src/data/financial_assets.json` is the generated 500 item dataset.
- `src/types.ts` keeps the shared asset, filter, and sort contracts.
- `src/utils/assets.ts` contains pure functions for normalization, filtering,
  sorting, pagination, similar-asset lookup, formatting, summary calculation,
  and price updates.
- `src/screens/HomeScreen.tsx` renders the portfolio list, summary metrics,
  filters, sorting controls, and incremental loading.
- `src/screens/AssetDetailScreen.tsx` renders all asset fields and
  the similar section.
- `src/components/*` contains small reusable UI.

## Run The App

Install dependencies:

```sh
npm install
```

Start Metro:

```sh
npm start
```

Run on iOS:

```sh
npx pod-install
npm run ios
```

or:

```sh
bundle install
bundle exec pod install --project-directory=ios
npm run ios
```

Run on Android:

```sh
npm run android
```

## Tests

Run all Jest tests:

```sh
npm test -- --runInBand
```

## Implemented Requirements

- Loads 500 generated financial assets from JSON.
- Displays asset name, current price, and daily percentage change.
- Randomly fluctuates current price every `2500ms`.
- Uses `FlatList` virtualization with incremental pagination.
- Filters by top gainers, top losers, stocks, and crypto.
- Sorts ascending and descending by name and daily percentage change through two
  toggle buttons.
- Opens a detail screen on parent asset press through React Navigation.
- Detail screen displays all asset fields except `id`.
- Detail screen includes a similar section filtered by selected asset name.
- Similar section reuses the same sort modes and does not navigate on child row
  press.
- Adds unit tests for pure calculation logic and an integration test for
  filter flow.

## Performance Notes

The starter screen had several bottlenecks:

- The interval was recreated every time `assets` changed.
- `Array.sort()` mutated React state directly.
- Filtering and sorting were coupled to render work.
- The list rendered without fixed layout hints or incremental loading.

Mitigations in this implementation:

- A single interval is created in `App.tsx` and cleaned up on unmount.
- Price updates use functional state updates.
- Sorting and filtering return new arrays and never mutate source state.
- Derived assets and summary data are memoized with `useMemo`.
- Rows are memoized with `React.memo`.
- `FlatList` uses `initialNumToRender`, `maxToRenderPerBatch`,
  `updateCellsBatchingPeriod`, `windowSize`, `removeClippedSubviews`, and
  `getItemLayout`.
- Only `PAGE_SIZE` items are shown at first, then more are appended as the user
  reaches the end.

## Data Generation

The JSON was generated from the provided script (`Data3 (1).txt`) and committed
as `src/data/financial_assets.json`.
