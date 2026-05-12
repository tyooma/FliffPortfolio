import React, { memo } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import type { SortDescriptor, SortKey } from '../types';

type SortToggleGroupProps = {
  label: string;
  sort: SortDescriptor;
  onSortPress: (key: SortKey) => void;
  style?: StyleProp<ViewStyle>;
  testIDPrefix?: string;
};

function SortToggleGroupComponent({
  label,
  sort,
  onSortPress,
  style,
  testIDPrefix = 'sort',
}: SortToggleGroupProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.track}>
        <SortButton
          active={sort.key === 'dailyChangePercent'}
          label={getDpcLabel(sort)}
          onPress={() => onSortPress('dailyChangePercent')}
          testID={`${testIDPrefix}-dpc-toggle`}
        />
        <SortButton
          active={sort.key === 'name'}
          label={getNameLabel(sort)}
          onPress={() => onSortPress('name')}
          testID={`${testIDPrefix}-name-toggle`}
        />
      </View>
    </View>
  );
}

export const SortToggleGroup = memo(SortToggleGroupComponent);

function SortButton({
  active,
  label,
  onPress,
  testID,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
  testID: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        active && styles.buttonActive,
        pressed && styles.buttonPressed,
      ]}
      testID={testID}
    >
      <Text
        numberOfLines={1}
        style={[styles.buttonText, active && styles.buttonTextActive]}
        testID={`${testID}-label`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function getDpcLabel(sort: SortDescriptor): string {
  const direction = sort.key === 'dailyChangePercent' ? sort.direction : 'desc';

  return direction === 'desc' ? 'DPC ↓' : 'DPC ↑';
}

function getNameLabel(sort: SortDescriptor): string {
  const direction = sort.key === 'name' ? sort.direction : 'asc';

  return direction === 'asc' ? 'Name A-Z' : 'Name Z-A';
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    color: '#59616d',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  track: {
    alignItems: 'center',
    backgroundColor: '#e7ebf0',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 6,
    padding: 4,
  },
  button: {
    alignItems: 'center',
    borderRadius: 6,
    flex: 1,
    justifyContent: 'center',
    minHeight: 38,
    paddingHorizontal: 12,
  },
  buttonPressed: {
    opacity: 0.76,
  },
  buttonActive: {
    backgroundColor: '#133528',
  },
  buttonText: {
    color: '#4b5563',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
  },
  buttonTextActive: {
    color: '#ffffff',
  },
});
