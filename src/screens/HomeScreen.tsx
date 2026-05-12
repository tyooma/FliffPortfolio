import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AssetRow } from '../components/AssetRow';
import { FilterSheet } from '../components/FilterSheet';
import { PortfolioFilterControls } from '../components/PortfolioFilterControls';
import { PortfolioHeader } from '../components/PortfolioHeader';
import type {
  Asset,
  AssetFilters,
  SortDescriptor,
  SortKey,
} from '../types';
import {
  ASSET_ROW_TOTAL_HEIGHT,
  DEFAULT_SORT,
  PAGE_SIZE,
  getActiveControlCount,
  getNextSort,
  getPortfolioSummary,
  getVisibleAssets,
  paginateAssets,
} from '../utils/assets';

type HomeScreenProps = {
  assets: Asset[];
  onAssetPress: (assetId: number) => void;
};

export function HomeScreen({ assets, onAssetPress }: HomeScreenProps) {
  const [filters, setFilters] = useState<AssetFilters>({
    assetType: 'all',
    performance: 'all',
  });
  const [sort, setSort] = useState<SortDescriptor>(DEFAULT_SORT);
  const [isFilterSheetVisible, setIsFilterSheetVisible] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredAssets = useMemo(
    () => getVisibleAssets(assets, filters, sort),
    [assets, filters, sort],
  );

  const visibleAssets = useMemo(
    () => paginateAssets(filteredAssets, visibleCount),
    [filteredAssets, visibleCount],
  );

  const summary = useMemo(
    () => getPortfolioSummary(filteredAssets),
    [filteredAssets],
  );

  const activeControlCount = getActiveControlCount(filters, sort);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters, sort]);

  const handleSortPress = useCallback((key: SortKey) => {
    setSort(currentSort => getNextSort(currentSort, key));
  }, []);

  const setAssetTypeFilter = useCallback(
    (assetType: AssetFilters['assetType']) => {
      setFilters(currentFilters =>
        currentFilters.assetType === assetType
          ? currentFilters
          : { ...currentFilters, assetType },
      );
    },
    [],
  );

  const setPerformanceFilter = useCallback(
    (performance: AssetFilters['performance']) => {
      setFilters(currentFilters =>
        currentFilters.performance === performance
          ? currentFilters
          : { ...currentFilters, performance },
      );
    },
    [],
  );

  const openFilterSheet = useCallback(() => {
    setIsFilterSheetVisible(true);
  }, []);

  const closeFilterSheet = useCallback(() => {
    setIsFilterSheetVisible(false);
  }, []);

  const handleEndReached = useCallback(() => {
    setVisibleCount(currentCount =>
      Math.min(currentCount + PAGE_SIZE, filteredAssets.length),
    );
  }, [filteredAssets.length]);

  const renderAsset: ListRenderItem<Asset> = useCallback(
    ({ item }) => <AssetRow asset={item} onPress={onAssetPress} />,
    [onAssetPress],
  );

  const listFooter =
    visibleAssets.length < filteredAssets.length ? (
      <Text style={styles.footerText}>Loading more assets...</Text>
    ) : (
      <Text style={styles.footerText}>End of results</Text>
    );

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <PortfolioHeader
        activeControlCount={activeControlCount}
        onFilterPress={openFilterSheet}
        summary={summary}
      />

      <FilterSheet
        activeControlCount={activeControlCount}
        onClose={closeFilterSheet}
        resultCount={filteredAssets.length}
        visible={isFilterSheetVisible}
      >
        <PortfolioFilterControls
          onPerformanceChange={setPerformanceFilter}
          onSortPress={handleSortPress}
          onTypeChange={setAssetTypeFilter}
          performanceFilter={filters.performance}
          sort={sort}
          typeFilter={filters.assetType}
        />
      </FilterSheet>

      <FlatList
        contentContainerStyle={styles.listContent}
        data={visibleAssets}
        getItemLayout={(_, index) => ({
          index,
          length: ASSET_ROW_TOTAL_HEIGHT,
          offset: ASSET_ROW_TOTAL_HEIGHT * index,
        })}
        initialNumToRender={14}
        keyExtractor={asset => String(asset.id)}
        ListEmptyComponent={<EmptyState />}
        ListFooterComponent={filteredAssets.length > 0 ? listFooter : null}
        maxToRenderPerBatch={16}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        removeClippedSubviews
        renderItem={renderAsset}
        testID="asset-list"
        updateCellsBatchingPeriod={32}
        windowSize={9}
      />
    </SafeAreaView>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>No matching assets</Text>
      <Text style={styles.emptyCopy}>
        Adjust filters to widen the portfolio.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  listContent: {
    paddingBottom: 18,
    paddingTop: 10,
  },
  footerText: {
    color: '#697386',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    paddingBottom: 18,
    paddingTop: 10,
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 48,
  },
  emptyTitle: {
    color: '#102027',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
  },
  emptyCopy: {
    color: '#697386',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0,
    textAlign: 'center',
  },
});
