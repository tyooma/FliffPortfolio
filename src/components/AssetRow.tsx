import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Asset } from '../types';
import {
  ASSET_ROW_HEIGHT,
  ASSET_ROW_VERTICAL_MARGIN,
  formatCurrency,
  formatPercent,
} from '../utils/assets';

type AssetRowProps = {
  asset: Asset;
  onPress?: (assetId: number) => void;
  compact?: boolean;
};

function AssetRowComponent({ asset, onPress, compact = false }: AssetRowProps) {
  const isPositive = asset.dailyChangePercent >= 0;

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress ? () => onPress(asset.id) : undefined}
      style={({ pressed }) => [
        styles.row,
        compact && styles.compactRow,
        pressed && onPress && styles.rowPressed,
      ]}
      testID={`asset-row-${asset.id}`}
    >
      <View
        style={[
          styles.symbolBadge,
          asset.type === 'crypto' ? styles.cryptoBadge : styles.stockBadge,
        ]}
      >
        <Text numberOfLines={1} style={styles.symbolText}>
          {asset.symbol}
        </Text>
      </View>

      <View style={styles.identity}>
        <Text
          numberOfLines={1}
          style={styles.assetName}
          testID={`asset-name-${asset.id}`}
        >
          {asset.name}
        </Text>
        <Text numberOfLines={1} style={styles.assetMeta}>
          {asset.type.toUpperCase()} / ID {asset.id}
        </Text>
      </View>

      <View style={styles.marketData}>
        <Text numberOfLines={1} style={styles.price}>
          {formatCurrency(asset.currentPrice)}
        </Text>
        <View
          style={[
            styles.changePill,
            isPositive ? styles.gainerPill : styles.loserPill,
          ]}
        >
          <Text
            numberOfLines={1}
            style={[
              styles.changeText,
              isPositive ? styles.gainerText : styles.loserText,
            ]}
          >
            {formatPercent(asset.dailyChangePercent)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export const AssetRow = memo(AssetRowComponent);

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    height: ASSET_ROW_HEIGHT,
    marginHorizontal: 16,
    marginVertical: ASSET_ROW_VERTICAL_MARGIN,
    paddingHorizontal: 12,
  },
  compactRow: {
    height: 78,
    marginHorizontal: 0,
  },
  rowPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.997 }],
  },
  symbolBadge: {
    alignItems: 'center',
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    width: 52,
  },
  cryptoBadge: {
    backgroundColor: '#fff4d7',
  },
  stockBadge: {
    backgroundColor: '#dff0ff',
  },
  symbolText: {
    color: '#102027',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
  },
  identity: {
    flex: 1,
    gap: 4,
    minWidth: 0,
  },
  assetName: {
    color: '#102027',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0,
  },
  assetMeta: {
    color: '#697386',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
  },
  marketData: {
    alignItems: 'flex-end',
    gap: 6,
    minWidth: 92,
  },
  price: {
    color: '#102027',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0,
  },
  changePill: {
    alignItems: 'center',
    borderRadius: 6,
    minWidth: 72,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  gainerPill: {
    backgroundColor: '#e4f5eb',
  },
  loserPill: {
    backgroundColor: '#fde9e7',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  gainerText: {
    color: '#24744f',
  },
  loserText: {
    color: '#b33a38',
  },
});
