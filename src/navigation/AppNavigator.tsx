import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AssetDetailScreen } from '../screens/AssetDetailScreen';
import { HomeScreen } from '../screens/HomeScreen';
import type { Asset, RootStackParamList } from '../types';

type AppNavigatorProps = {
  assets: Asset[];
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator({ assets }: AppNavigatorProps) {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home">
          {({ navigation }) => (
            <HomeScreen
              assets={assets}
              onAssetPress={assetId =>
                navigation.navigate('AssetDetail', { assetId })
              }
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="AssetDetail">
          {({ navigation, route }) => (
            <AssetDetailRoute
              assetId={route.params.assetId}
              assets={assets}
              onBack={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function AssetDetailRoute({
  assetId,
  assets,
  onBack,
}: {
  assetId: number;
  assets: Asset[];
  onBack: () => void;
}) {
  const selectedAsset = useMemo(
    () => assets.find(asset => asset.id === assetId),
    [assetId, assets],
  );

  if (!selectedAsset) {
    return (
      <View style={styles.missingAsset}>
        <Text style={styles.missingTitle}>Asset not found</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onBack}
          style={({ pressed }) => [
            styles.missingBackButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.missingBackText}>Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <AssetDetailScreen asset={selectedAsset} assets={assets} onBack={onBack} />
  );
}

const styles = StyleSheet.create({
  missingAsset: {
    alignItems: 'center',
    backgroundColor: '#f5f7fb',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  missingTitle: {
    color: '#102027',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
  missingBackButton: {
    alignItems: 'center',
    backgroundColor: '#133528',
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 16,
    minHeight: 40,
    paddingHorizontal: 18,
  },
  missingBackText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
  },
  pressed: {
    opacity: 0.72,
  },
});
