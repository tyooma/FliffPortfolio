import React, { memo } from 'react';

import type {
  AssetTypeFilter,
  PerformanceFilter,
  SortDescriptor,
  SortKey,
} from '../types';
import { SegmentedControl } from './SegmentedControl';
import { SortToggleGroup } from './SortToggleGroup';

type PortfolioFilterControlsProps = {
  performanceFilter: PerformanceFilter;
  sort: SortDescriptor;
  typeFilter: AssetTypeFilter;
  onPerformanceChange: (value: PerformanceFilter) => void;
  onSortPress: (key: SortKey) => void;
  onTypeChange: (value: AssetTypeFilter) => void;
};

const TYPE_FILTER_OPTIONS: Array<{
  label: string;
  value: AssetTypeFilter;
  testID: string;
}> = [
  { label: 'All', value: 'all', testID: 'type-filter-all' },
  { label: 'Stocks', value: 'stock', testID: 'type-filter-stock' },
  { label: 'Crypto', value: 'crypto', testID: 'type-filter-crypto' },
];

const PERFORMANCE_FILTER_OPTIONS: Array<{
  label: string;
  value: PerformanceFilter;
  testID: string;
}> = [
  { label: 'All', value: 'all', testID: 'performance-filter-all' },
  { label: 'Gainers', value: 'gainers', testID: 'performance-filter-gainers' },
  { label: 'Losers', value: 'losers', testID: 'performance-filter-losers' },
];

function PortfolioFilterControlsComponent({
  performanceFilter,
  sort,
  typeFilter,
  onPerformanceChange,
  onSortPress,
  onTypeChange,
}: PortfolioFilterControlsProps) {
  return (
    <>
      <SortToggleGroup
        label="Sort"
        onSortPress={onSortPress}
        sort={sort}
        testIDPrefix="sort"
      />
      <SegmentedControl
        label="Performance"
        onChange={onPerformanceChange}
        options={PERFORMANCE_FILTER_OPTIONS}
        value={performanceFilter}
      />
      <SegmentedControl
        label="Asset Type"
        onChange={onTypeChange}
        options={TYPE_FILTER_OPTIONS}
        value={typeFilter}
      />
    </>
  );
}

export const PortfolioFilterControls = memo(PortfolioFilterControlsComponent);
