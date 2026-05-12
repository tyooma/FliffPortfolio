import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import rawAssets from './src/data/financial_assets.json';
import { AppNavigator } from './src/navigation/AppNavigator';
import {
  PRICE_UPDATE_INTERVAL_MS,
  normalizeAssets,
  updateAssetPrices,
} from './src/utils/assets';

function App() {
  const [assets, setAssets] = useState(() => normalizeAssets(rawAssets));

  useEffect(() => {
    const priceTicker = setInterval(() => {
      setAssets(currentAssets => updateAssetPrices(currentAssets));
    }, PRICE_UPDATE_INTERVAL_MS);

    return () => clearInterval(priceTicker);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={styles.app.backgroundColor}
      />
      <View style={styles.app}>
        <AppNavigator assets={assets} />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
});

export default App;
