import React, {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type FilterSheetProps = {
  activeControlCount: number;
  children: ReactNode;
  resultCount: number;
  visible: boolean;
  onClose: () => void;
};

const HIDDEN_TRANSLATE_Y = 520;
const CLOSE_DISTANCE = 90;

export function FilterSheet({
  activeControlCount,
  children,
  resultCount,
  visible,
  onClose,
}: FilterSheetProps) {
  const [isMounted, setIsMounted] = useState(visible);
  const translateY = useRef(new Animated.Value(HIDDEN_TRANSLATE_Y)).current;
  const isClosing = useRef(false);

  const animateOpen = useCallback(() => {
    isClosing.current = false;
    translateY.setValue(HIDDEN_TRANSLATE_Y);
    Animated.spring(translateY, {
      damping: 24,
      mass: 0.9,
      stiffness: 260,
      toValue: 0,
      useNativeDriver: false,
    }).start();
  }, [translateY]);

  const animateClose = useCallback(
    (notifyParent: boolean) => {
      if (isClosing.current) {
        return;
      }

      isClosing.current = true;
      Animated.timing(translateY, {
        duration: 180,
        toValue: HIDDEN_TRANSLATE_Y,
        useNativeDriver: false,
      }).start(() => {
        isClosing.current = false;
        setIsMounted(false);

        if (notifyParent) {
          onClose();
        }
      });
    },
    [onClose, translateY],
  );

  useEffect(() => {
    if (visible) {
      setIsMounted(true);
      return;
    }

    if (isMounted) {
      animateClose(false);
    }
  }, [animateClose, isMounted, visible]);

  useEffect(() => {
    if (visible && isMounted) {
      animateOpen();
    }
  }, [animateOpen, isMounted, visible]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          translateY.stopAnimation();
        },
        onPanResponderMove: (_, gestureState) => {
          translateY.setValue(Math.max(0, gestureState.dy));
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dy > CLOSE_DISTANCE || gestureState.vy > 0.75) {
            animateClose(true);
            return;
          }

          Animated.spring(translateY, {
            damping: 22,
            stiffness: 260,
            toValue: 0,
            useNativeDriver: false,
          }).start();
        },
      }),
    [animateClose, translateY],
  );

  if (!isMounted) {
    return null;
  }

  return (
    <Modal
      animationType="none"
      onRequestClose={() => animateClose(true)}
      transparent
      visible={isMounted}
    >
      <View style={styles.modalRoot}>
        <Pressable
          accessibilityRole="button"
          onPress={() => animateClose(true)}
          style={styles.backdrop}
          testID="filter-sheet-backdrop"
        />

        <Animated.View
          style={[styles.sheet, { transform: [{ translateY }] }]}
          testID="filter-sheet"
        >
          <View
            style={styles.dragArea}
            testID="filter-sheet-drag-area"
            {...panResponder.panHandlers}
          >
            <View style={styles.handle} />

            <View style={styles.header}>
              <View style={styles.headerCopy}>
                <Text style={styles.title}>Filters</Text>
                <Text style={styles.resultCount} testID="asset-count">
                  {resultCount} assets
                </Text>
              </View>

              {activeControlCount > 0 ? (
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>
                    {activeControlCount}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>

          <Pressable
            accessibilityLabel="Close filters"
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => animateClose(true)}
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.pressed,
            ]}
            testID="filter-sheet-close"
          >
            <CloseIcon />
          </Pressable>

          <View style={styles.content}>{children}</View>
        </Animated.View>
      </View>
    </Modal>
  );
}

function CloseIcon() {
  return (
    <View style={styles.closeIcon}>
      <View style={[styles.closeIconLine, styles.closeIconLineLeft]} />
      <View style={[styles.closeIconLine, styles.closeIconLineRight]} />
    </View>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    backgroundColor: 'rgba(16, 32, 39, 0.34)',
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 38,
    paddingHorizontal: 16,
    paddingTop: 0,
    position: 'relative',
  },
  dragArea: {
    marginHorizontal: -16,
    paddingBottom: 14,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: '#cbd5df',
    borderRadius: 3,
    height: 5,
    marginBottom: 18,
    width: 42,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    paddingRight: 56,
  },
  headerCopy: {
    flex: 1,
  },
  title: {
    color: '#102027',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
  },
  resultCount: {
    color: '#697386',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
    marginTop: 2,
  },
  activeBadge: {
    alignItems: 'center',
    backgroundColor: '#133528',
    borderRadius: 12,
    height: 24,
    justifyContent: 'center',
    minWidth: 24,
    paddingHorizontal: 7,
  },
  activeBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  closeButton: {
    alignItems: 'center',
    backgroundColor: '#eef2f5',
    borderRadius: 8,
    height: 38,
    justifyContent: 'center',
    position: 'absolute',
    right: 16,
    top: 33,
    width: 38,
  },
  pressed: {
    opacity: 0.72,
  },
  closeIcon: {
    height: 18,
    width: 18,
  },
  closeIconLine: {
    backgroundColor: '#102027',
    borderRadius: 1,
    height: 2,
    left: 2,
    position: 'absolute',
    top: 8,
    width: 14,
  },
  closeIconLineLeft: {
    transform: [{ rotate: '45deg' }],
  },
  closeIconLineRight: {
    transform: [{ rotate: '-45deg' }],
  },
  content: {
    gap: 12,
    paddingTop: 18,
  },
});
