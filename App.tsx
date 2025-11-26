/**
 * OfficeSpace App - Clean Architecture
 * 
 * Architecture Pattern (Similar to iOS MVVM):
 * - Models: Data structures (src/models/)
 * - Views: Screen components (src/screens/)
 * - ViewModels: Custom hooks (src/hooks/)
 * - Components: Reusable UI (src/components/)
 * - Data Layer: Repositories (src/data/)
 */

import React, { useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Space } from './src/models/Space';
import { HomeScreen } from './src/screens/HomeScreen';
import { DetailScreen } from './src/screens/DetailScreen';

// --- MAIN APP ---
export default function App() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.appContainer}>
        <StatusBar barStyle="dark-content" />
        {selectedSpace ? (
          <DetailScreen 
            space={selectedSpace} 
            onBack={() => setSelectedSpace(null)} 
          />
        ) : (
          <HomeScreen onNavigate={setSelectedSpace} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
});