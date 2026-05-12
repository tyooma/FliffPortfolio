import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AssetRow } from '../components/AssetRow';
import { SortToggleGroup } from '../components/SortToggleGroup';
import type { Asset, SortDescriptor, SortKey } from '../types';
import {
  DEFAULT_SORT,
  formatCurrency,
  formatPercent,
  getNextSort,
  getSimilarAssets,
} from '../utils/assets';

type AssetDetailScreenProps = {
  asset: Asset;
  assets: Asset[];
  onBack: () => void;
};

export function AssetDetailScreen({
  asset,
  assets,
  onBack,
}: AssetDetailScreenProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={onBack}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
          testID="detail-back"
        >
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <AssetHero asset={asset} />
        <AssetFieldsSection asset={asset} />
        <SimilarAssetsSection asset={asset} assets={assets} />
      </ScrollView>
    </SafeAreaView>
  );
}

function AssetHero({ asset }: { asset: Asset }) {
  const isPositiveChange = asset.dailyChangePercent >= 0;

  return (
    <View style={styles.hero}>
      <View
        style={[
          styles.heroBadge,
          asset.type === 'crypto' ? styles.cryptoBadge : styles.stockBadge,
        ]}
      >
        <Text numberOfLines={1} style={styles.heroSymbol}>
          {asset.symbol}
        </Text>
      </View>
      <Text numberOfLines={2} style={styles.title}>
        {asset.name}
      </Text>
      <Text style={styles.typeText}>{asset.type.toUpperCase()}</Text>
      <Text style={styles.price}>{formatCurrency(asset.currentPrice)}</Text>
      <View
        style={[
          styles.changeBadge,
          isPositiveChange ? styles.gainerBadge : styles.loserBadge,
        ]}
      >
        <Text
          style={[
            styles.changeText,
            isPositiveChange ? styles.gainerText : styles.loserText,
          ]}
        >
          {formatPercent(asset.dailyChangePercent)} DPC
        </Text>
      </View>
    </View>
  );
}

function AssetFieldsSection({ asset }: { asset: Asset }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Asset Fields</Text>
      <FieldRow label="Name" value={asset.name} />
      <FieldRow label="Symbol" value={asset.symbol} />
      <FieldRow label="Type" value={asset.type} />
      <FieldRow
        label="Current Price"
        value={formatCurrency(asset.currentPrice)}
      />
      <FieldRow
        label="Daily Percentage Change"
        value={formatPercent(asset.dailyChangePercent)}
      />
    </View>
  );
}

function SimilarAssetsSection({
  asset,
  assets,
}: {
  asset: Asset;
  assets: Asset[];
}) {
  const [similarSort, setSimilarSort] = useState<SortDescriptor>(DEFAULT_SORT);

  const similarAssets = useMemo(
    () => getSimilarAssets(assets, asset, similarSort),
    [asset, assets, similarSort],
  );

  const handleSortPress = useCallback((key: SortKey) => {
    setSimilarSort(currentSort => getNextSort(currentSort, key));
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Similar</Text>
      <Text style={styles.sectionMeta}>
        {similarAssets.length} assets named {asset.name}
      </Text>

      <SortToggleGroup
        label="Sort Similar"
        onSortPress={handleSortPress}
        sort={similarSort}
        style={styles.similarSort}
        testIDPrefix="detail-sort"
      />

      {similarAssets.length > 0 ? (
        <View style={styles.similarList}>
          {similarAssets.map(similarAsset => (
            <AssetRow asset={similarAsset} compact key={similarAsset.id} />
          ))}
        </View>
      ) : (
        <View style={styles.emptySimilar}>
          <Text style={styles.emptySimilarTitle}>No sibling assets</Text>
          <Text style={styles.emptySimilarCopy}>
            This generated dataset has no other asset with the same name.
          </Text>
        </View>
      )}
    </View>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text numberOfLines={2} style={styles.fieldValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  backButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderColor: '#d7dee8',
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 38,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.72,
  },
  backText: {
    color: '#133528',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: '#133528',
    borderRadius: 8,
    marginTop: 14,
    padding: 22,
  },
  heroBadge: {
    alignItems: 'center',
    borderRadius: 8,
    height: 62,
    justifyContent: 'center',
    width: 70,
  },
  cryptoBadge: {
    backgroundColor: '#f0b84b',
  },
  stockBadge: {
    backgroundColor: '#8bc2f2',
  },
  heroSymbol: {
    color: '#102027',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
  title: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 16,
    textAlign: 'center',
  },
  typeText: {
    color: '#c7d4ce',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 8,
  },
  price: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 14,
  },
  changeBadge: {
    borderRadius: 8,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  gainerBadge: {
    backgroundColor: '#e4f5eb',
  },
  loserBadge: {
    backgroundColor: '#fde9e7',
  },
  changeText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
  },
  gainerText: {
    color: '#24744f',
  },
  loserText: {
    color: '#b33a38',
  },
  section: {
    marginTop: 18,
  },
  sectionTitle: {
    color: '#102027',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
  sectionMeta: {
    color: '#697386',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 3,
  },
  fieldRow: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    marginTop: 8,
    minHeight: 54,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  fieldLabel: {
    color: '#697386',
    flex: 1,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
  },
  fieldValue: {
    color: '#102027',
    flex: 1.2,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'right',
  },
  similarSort: {
    marginTop: 12,
  },
  similarList: {
    marginTop: 10,
  },
  emptySimilar: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    gap: 5,
    marginTop: 10,
    padding: 20,
  },
  emptySimilarTitle: {
    color: '#102027',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
  },
  emptySimilarCopy: {
    color: '#697386',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0,
    textAlign: 'center',
  },
});
