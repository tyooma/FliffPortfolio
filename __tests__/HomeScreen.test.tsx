import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { HomeScreen } from '../src/screens/HomeScreen';
import type { Asset } from '../src/types';

const fixtureAssets: Asset[] = [
  {
    id: 1,
    name: 'Apple Inc.',
    symbol: 'AI',
    type: 'stock',
    currentPrice: 175,
    dailyChangePercent: 1.5,
  },
  {
    id: 2,
    name: 'Bitcoin',
    symbol: 'B',
    type: 'crypto',
    currentPrice: 65000,
    dailyChangePercent: 3.4,
  },
  {
    id: 3,
    name: 'Tesla Inc.',
    symbol: 'TI',
    type: 'stock',
    currentPrice: 240,
    dailyChangePercent: -0.4,
  },
  {
    id: 4,
    name: 'Ethereum',
    symbol: 'E',
    type: 'crypto',
    currentPrice: 3200,
    dailyChangePercent: -2.1,
  },
];

describe('HomeScreen integration', () => {
  test('lets the user combine asset type and performance filters', () => {
    jest.useFakeTimers();

    const onAssetPress = jest.fn();

    const { unmount } = render(
      <HomeScreen assets={fixtureAssets} onAssetPress={onAssetPress} />,
    );

    fireEvent.press(screen.getByTestId('filter-open'));

    fireEvent.press(screen.getByTestId('type-filter-crypto'));

    expect(screen.getByTestId('asset-name-2').props.children).toBe('Bitcoin');
    expect(screen.getByTestId('asset-name-4').props.children).toBe('Ethereum');
    expect(screen.queryByTestId('asset-name-1')).toBeNull();

    act(() => {
      jest.runOnlyPendingTimers();
    });

    fireEvent.press(screen.getByTestId('performance-filter-losers'));

    expect(readText(screen.getByTestId('asset-count'))).toBe('1 assets');
    expect(screen.getByTestId('asset-name-4').props.children).toBe('Ethereum');
    expect(screen.queryByTestId('asset-name-2')).toBeNull();

    fireEvent.press(screen.getByTestId('asset-row-4'));

    expect(onAssetPress).toHaveBeenCalledWith(4);

    act(() => {
      unmount();
      jest.runOnlyPendingTimers();
    });

    jest.useRealTimers();
  });

  test('toggles DPC and name sort buttons with compact labels', () => {
    jest.useFakeTimers();

    const { unmount } = render(
      <HomeScreen assets={fixtureAssets} onAssetPress={jest.fn()} />,
    );

    fireEvent.press(screen.getByTestId('filter-open'));

    expect(readText(screen.getByTestId('sort-dpc-toggle-label'))).toBe('DPC ↓');
    expect(getRenderedAssetNames()[0]).toBe('Bitcoin');

    fireEvent.press(screen.getByTestId('sort-dpc-toggle'));

    expect(readText(screen.getByTestId('sort-dpc-toggle-label'))).toBe('DPC ↑');
    expect(getRenderedAssetNames()[0]).toBe('Ethereum');

    fireEvent.press(screen.getByTestId('sort-name-toggle'));

    expect(readText(screen.getByTestId('sort-name-toggle-label'))).toBe(
      'Name A-Z',
    );
    expect(getRenderedAssetNames()[0]).toBe('Apple Inc.');

    fireEvent.press(screen.getByTestId('sort-name-toggle'));

    expect(readText(screen.getByTestId('sort-name-toggle-label'))).toBe(
      'Name Z-A',
    );
    expect(getRenderedAssetNames()[0]).toBe('Tesla Inc.');

    act(() => {
      unmount();
      jest.runOnlyPendingTimers();
    });

    jest.useRealTimers();
  });
});

function readText(node: { props: { children?: unknown } }): string {
  const children = node.props.children;

  return Array.isArray(children) ? children.join('') : String(children);
}

function getRenderedAssetNames(): string[] {
  return screen.queryAllByTestId(/^asset-name-/).map(readText);
}
