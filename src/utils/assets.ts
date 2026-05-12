import type {
  Asset,
  AssetFilters,
  AssetType,
  PortfolioSummary,
  RawAsset,
  SortDescriptor,
  SortKey,
} from '../types';

export const PRICE_UPDATE_INTERVAL_MS = 2500;
export const PAGE_SIZE = 40;
export const ASSET_ROW_HEIGHT = 88;
export const ASSET_ROW_VERTICAL_MARGIN = 5;
export const ASSET_ROW_TOTAL_HEIGHT =
  ASSET_ROW_HEIGHT + ASSET_ROW_VERTICAL_MARGIN * 2;

const DEFAULT_FILTERS: AssetFilters = {
  assetType: 'all',
  performance: 'all',
};

export const DEFAULT_SORT: SortDescriptor = {
  key: 'dailyChangePercent',
  direction: 'desc',
};

export function normalizeAssets(rawAssets: ReadonlyArray<RawAsset>): Asset[] {
  return rawAssets.map((asset, index) => ({
    id: Number.isFinite(asset.id) ? Number(asset.id) : index + 1,
    name: String(asset.name),
    symbol: String(asset.symbol),
    type: normalizeAssetType(asset.type),
    currentPrice: roundMoney(Number(asset.currentPrice)),
    dailyChangePercent: roundPercent(Number(asset.dailyChangePercent)),
  }));
}

export function normalizeAssetType(type: string): AssetType {
  return type === 'crypto' ? 'crypto' : 'stock';
}

export function getNextSort(
  currentSort: SortDescriptor,
  key: SortKey,
): SortDescriptor {
  if (currentSort.key !== key) {
    return {
      key,
      direction: key === 'dailyChangePercent' ? 'desc' : 'asc',
    };
  }

  return {
    key,
    direction: currentSort.direction === 'asc' ? 'desc' : 'asc',
  };
}

export function getActiveControlCount(
  filters: AssetFilters,
  sort: SortDescriptor,
): number {
  let count = 0;

  if (filters.assetType !== DEFAULT_FILTERS.assetType) {
    count += 1;
  }

  if (filters.performance !== DEFAULT_FILTERS.performance) {
    count += 1;
  }

  if (
    sort.key !== DEFAULT_SORT.key ||
    sort.direction !== DEFAULT_SORT.direction
  ) {
    count += 1;
  }

  return count;
}

export function getVisibleAssets(
  assets: ReadonlyArray<Asset>,
  filters: Partial<AssetFilters> = DEFAULT_FILTERS,
  sort: SortDescriptor = DEFAULT_SORT,
): Asset[] {
  return sortAssets(
    filterAssets(assets, { ...DEFAULT_FILTERS, ...filters }),
    sort,
  );
}

export function filterAssets(
  assets: ReadonlyArray<Asset>,
  filters: AssetFilters,
): Asset[] {
  return assets.filter(asset => {
    if (filters.assetType !== 'all' && asset.type !== filters.assetType) {
      return false;
    }

    if (filters.performance === 'gainers') {
      return asset.dailyChangePercent > 0;
    }

    if (filters.performance === 'losers') {
      return asset.dailyChangePercent < 0;
    }

    return true;
  });
}

export function sortAssets(
  assets: ReadonlyArray<Asset>,
  sort: SortDescriptor,
): Asset[] {
  const direction = sort.direction === 'asc' ? 1 : -1;

  return [...assets].sort((assetA, assetB) => {
    const comparison =
      sort.key === 'name'
        ? assetA.name.localeCompare(assetB.name)
        : assetA.dailyChangePercent - assetB.dailyChangePercent;

    if (comparison !== 0) {
      return comparison * direction;
    }

    return assetA.id - assetB.id;
  });
}

export function paginateAssets(
  assets: ReadonlyArray<Asset>,
  visibleCount: number,
): Asset[] {
  return assets.slice(0, Math.max(0, visibleCount));
}

export function getSimilarAssets(
  assets: ReadonlyArray<Asset>,
  selectedAsset: Asset,
  sort: SortDescriptor = DEFAULT_SORT,
): Asset[] {
  return sortAssets(
    assets.filter(
      asset =>
        asset.id !== selectedAsset.id && asset.name === selectedAsset.name,
    ),
    sort,
  );
}

export function getPortfolioSummary(
  assets: ReadonlyArray<Asset>,
): PortfolioSummary {
  if (assets.length === 0) {
    return {
      totalValue: 0,
      averageChange: 0,
      gainers: 0,
      losers: 0,
    };
  }

  const totals = assets.reduce(
    (summary, asset) => {
      summary.totalValue += asset.currentPrice;
      summary.changeTotal += asset.dailyChangePercent;

      if (asset.dailyChangePercent > 0) {
        summary.gainers += 1;
      }

      if (asset.dailyChangePercent < 0) {
        summary.losers += 1;
      }

      return summary;
    },
    {
      totalValue: 0,
      changeTotal: 0,
      gainers: 0,
      losers: 0,
    },
  );

  return {
    totalValue: roundMoney(totals.totalValue),
    averageChange: roundPercent(totals.changeTotal / assets.length),
    gainers: totals.gainers,
    losers: totals.losers,
  };
}

export function updateAssetPrices(
  assets: ReadonlyArray<Asset>,
  random: () => number = Math.random,
): Asset[] {
  return assets.map(asset => {
    const volatility = asset.type === 'crypto' ? 0.018 : 0.009;
    const movement = (random() - 0.5) * 2 * volatility;

    return {
      ...asset,
      currentPrice: roundMoney(
        Math.max(1, asset.currentPrice * (1 + movement)),
      ),
    };
  });
}

export function formatCurrency(value: number): string {
  const sign = value < 0 ? '-' : '';
  const fixedValue = Math.abs(value).toFixed(2);
  const [dollars, cents] = fixedValue.split('.');
  const groupedDollars = dollars.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return `${sign}$${groupedDollars}.${cents}`;
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? '+' : '';

  return `${sign}${value.toFixed(2)}%`;
}

export function roundMoney(value: number): number {
  return Number.isFinite(value) ? Number(value.toFixed(2)) : 0;
}

export function roundPercent(value: number): number {
  return Number.isFinite(value) ? Number(value.toFixed(2)) : 0;
}
