import React, { memo } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

type SegmentedOption<T extends string> = {
  label: string;
  value: T;
  testID?: string;
};

type SegmentedControlProps<T extends string> = {
  label: string;
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  style?: StyleProp<ViewStyle>;
};

function SegmentedControlComponent<T extends string>({
  label,
  options,
  value,
  onChange,
  style,
}: SegmentedControlProps<T>) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.track}>
        {options.map(option => {
          const isSelected = option.value === value;

          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              hitSlop={8}
              key={option.value}
              onPress={() => onChange(option.value)}
              style={({ pressed }) => [
                styles.option,
                isSelected && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
              testID={option.testID}
            >
              <Text
                numberOfLines={1}
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export const SegmentedControl = memo(
  SegmentedControlComponent,
) as typeof SegmentedControlComponent;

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
    flexWrap: 'wrap',
    gap: 6,
    padding: 4,
  },
  option: {
    alignItems: 'center',
    borderRadius: 6,
    flexGrow: 1,
    justifyContent: 'center',
    minHeight: 36,
    minWidth: 78,
    paddingHorizontal: 12,
  },
  optionPressed: {
    opacity: 0.76,
  },
  optionSelected: {
    backgroundColor: '#133528',
  },
  optionText: {
    color: '#4b5563',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
  },
  optionTextSelected: {
    color: '#ffffff',
  },
});
