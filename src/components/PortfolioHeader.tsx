import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { PortfolioSummary } from '../types';
import { formatCurrency, formatPercent } from '../utils/assets';

type PortfolioHeaderProps = {
  activeControlCount: number;
  onFilterPress: () => void;
  summary: PortfolioSummary;
};

function PortfolioHeaderComponent({
  activeControlCount,
  onFilterPress,
  summary,
}: PortfolioHeaderProps) {
  return (
    <>
      <View style={styles.header}>
        <View style={styles.titleGroup}>
          <Text style={styles.eyebrow}>FLIFF TAKE HOME</Text>
          <Text style={styles.title}>Portfolio Tracker</Text>
        </View>

        <Pressable
          accessibilityLabel="Open filters"
          accessibilityRole="button"
          hitSlop={8}
          onPress={onFilterPress}
          style={({ pressed }) => [
            styles.filterButton,
            pressed && styles.filterButtonPressed,
          ]}
          testID="filter-open"
        >
          <FilterGlyph />
          {activeControlCount > 0 ? (
            <View style={styles.filterBadge} testID="filter-active-badge">
              <Text style={styles.filterBadgeText}>{activeControlCount}</Text>
            </View>
          ) : null}
        </Pressable>
      </View>

      <View style={styles.summaryGrid}>
        <SummaryTile
          label="Total Value"
          value={formatCurrency(summary.totalValue)}
        />
        <SummaryTile
          label="Avg DPC"
          value={formatPercent(summary.averageChange)}
        />
        <SummaryTile
          label="Gainers"
          value={`${summary.gainers}/${summary.losers}`}
        />
      </View>
    </>
  );
}

export const PortfolioHeader = memo(PortfolioHeaderComponent);

function FilterGlyph() {
  return (
    <View style={styles.filterGlyph}>
      <View style={[styles.filterGlyphLine, styles.filterGlyphLineTop]} />
      <View style={[styles.filterGlyphLine, styles.filterGlyphLineMiddle]} />
      <View style={[styles.filterGlyphLine, styles.filterGlyphLineBottom]} />
    </View>
  );
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryTile}>
      <Text numberOfLines={1} style={styles.summaryLabel}>
        {label}
      </Text>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.summaryValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  titleGroup: {
    flex: 1,
    minWidth: 0,
  },
  eyebrow: {
    color: '#3d6fb6',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  title: {
    color: '#102027',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 4,
  },
  filterButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#d7dee8',
    borderRadius: 8,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    position: 'relative',
    width: 46,
  },
  filterButtonPressed: {
    opacity: 0.72,
  },
  filterGlyph: {
    height: 22,
    justifyContent: 'center',
    width: 24,
  },
  filterGlyphLine: {
    backgroundColor: '#102027',
    borderRadius: 2,
    height: 3,
    position: 'absolute',
  },
  filterGlyphLineTop: {
    left: 2,
    top: 3,
    width: 20,
  },
  filterGlyphLineMiddle: {
    left: 5,
    top: 10,
    width: 14,
  },
  filterGlyphLineBottom: {
    left: 8,
    top: 17,
    width: 8,
  },
  filterBadge: {
    alignItems: 'center',
    backgroundColor: '#d94d42',
    borderColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    minWidth: 20,
    position: 'absolute',
    right: -6,
    top: -6,
  },
  filterBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  summaryTile: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    minHeight: 72,
    padding: 12,
  },
  summaryLabel: {
    color: '#697386',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
  },
  summaryValue: {
    color: '#102027',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 8,
  },
});
