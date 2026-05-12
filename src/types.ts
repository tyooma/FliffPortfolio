export type AssetType = 'stock' | 'crypto';

export type PerformanceFilter = 'all' | 'gainers' | 'losers';

export type AssetTypeFilter = 'all' | AssetType;

export type SortKey = 'name' | 'dailyChangePercent';

export type SortDirection = 'asc' | 'desc';

export type SortDescriptor = {
  key: SortKey;
  direction: SortDirection;
};

export type Asset = {
  id: number;
  name: string;
  symbol: string;
  type: AssetType;
  currentPrice: number;
  dailyChangePercent: number;
};

export type RawAsset = Omit<Asset, 'type'> & {
  type: string;
};

export type AssetFilters = {
  assetType: AssetTypeFilter;
  performance: PerformanceFilter;
};

export type PortfolioSummary = {
  totalValue: number;
  averageChange: number;
  gainers: number;
  losers: number;
};

export type RootStackParamList = {
  Home: undefined;
  AssetDetail: {
    assetId: number;
  };
};
