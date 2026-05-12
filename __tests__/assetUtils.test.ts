import type { Asset } from '../src/types';
import {
  filterAssets,
  formatCurrency,
  formatPercent,
  getActiveControlCount,
  getNextSort,
  getPortfolioSummary,
  getSimilarAssets,
  sortAssets,
  updateAssetPrices,
} from '../src/utils/assets';

const assets: Asset[] = [
  {
    id: 1,
    name: 'Tesla Inc.',
    symbol: 'TI',
    type: 'stock',
    currentPrice: 100,
    dailyChangePercent: 4.5,
  },
  {
    id: 2,
    name: 'Bitcoin',
    symbol: 'B',
    type: 'crypto',
    currentPrice: 200,
    dailyChangePercent: -2.2,
  },
  {
    id: 3,
    name: 'Apple Inc.',
    symbol: 'AI',
    type: 'stock',
    currentPrice: 150,
    dailyChangePercent: 1.1,
  },
  {
    id: 4,
    name: 'Tesla Inc.',
    symbol: 'TI',
    type: 'crypto',
    currentPrice: 80,
    dailyChangePercent: -0.6,
  },
];

describe('asset utilities', () => {
  test('filters by asset type and performance without mutating input', () => {
    const cryptoLosers = filterAssets(assets, {
      assetType: 'crypto',
      performance: 'losers',
    });

    expect(cryptoLosers.map(asset => asset.id)).toEqual([2, 4]);
    expect(assets.map(asset => asset.id)).toEqual([1, 2, 3, 4]);
  });

  test('sorts by name and DPC with stable id fallback', () => {
    expect(
      sortAssets(assets, { key: 'name', direction: 'asc' }).map(
        asset => asset.name,
      ),
    ).toEqual(['Apple Inc.', 'Bitcoin', 'Tesla Inc.', 'Tesla Inc.']);

    expect(
      sortAssets(assets, { key: 'dailyChangePercent', direction: 'desc' }).map(
        asset => asset.id,
      ),
    ).toEqual([1, 3, 4, 2]);
  });

  test('toggles sort state from two high-level sort buttons', () => {
    expect(
      getNextSort({ key: 'dailyChangePercent', direction: 'desc' }, 'name'),
    ).toEqual({ key: 'name', direction: 'asc' });

    expect(getNextSort({ key: 'name', direction: 'asc' }, 'name')).toEqual({
      key: 'name',
      direction: 'desc',
    });

    expect(
      getNextSort({ key: 'name', direction: 'desc' }, 'dailyChangePercent'),
    ).toEqual({ key: 'dailyChangePercent', direction: 'desc' });

    expect(
      getNextSort(
        { key: 'dailyChangePercent', direction: 'desc' },
        'dailyChangePercent',
      ),
    ).toEqual({ key: 'dailyChangePercent', direction: 'asc' });
  });

  test('counts active filter and sort controls', () => {
    expect(
      getActiveControlCount(
        { assetType: 'all', performance: 'all' },
        { key: 'dailyChangePercent', direction: 'desc' },
      ),
    ).toBe(0);

    expect(
      getActiveControlCount(
        { assetType: 'crypto', performance: 'all' },
        { key: 'dailyChangePercent', direction: 'desc' },
      ),
    ).toBe(1);

    expect(
      getActiveControlCount(
        { assetType: 'crypto', performance: 'gainers' },
        { key: 'dailyChangePercent', direction: 'desc' },
      ),
    ).toBe(2);

    expect(
      getActiveControlCount(
        { assetType: 'crypto', performance: 'gainers' },
        { key: 'name', direction: 'asc' },
      ),
    ).toBe(3);
  });

  test('returns similarly named assets sorted with the requested descriptor', () => {
    const similar = getSimilarAssets(assets, assets[0], {
      key: 'dailyChangePercent',
      direction: 'asc',
    });

    expect(similar.map(asset => asset.id)).toEqual([4]);
  });

  test('updates prices with bounded volatility and preserves other fields', () => {
    const updatedAssets = updateAssetPrices(assets, () => 0.75);

    expect(updatedAssets[0]).toMatchObject({
      id: 1,
      currentPrice: 100.45,
      dailyChangePercent: 4.5,
    });
    expect(updatedAssets[1]).toMatchObject({
      id: 2,
      currentPrice: 201.8,
      dailyChangePercent: -2.2,
    });
    expect(updatedAssets[0]).not.toBe(assets[0]);
  });

  test('calculates summary and display formats', () => {
    expect(getPortfolioSummary(assets)).toEqual({
      totalValue: 530,
      averageChange: 0.7,
      gainers: 2,
      losers: 2,
    });

    expect(formatCurrency(1234567.89)).toBe('$1,234,567.89');
    expect(formatPercent(2.5)).toBe('+2.50%');
    expect(formatPercent(-1)).toBe('-1.00%');
  });
});
