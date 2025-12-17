import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/screens/HomeScreen';
import { ConverterScreen } from './src/screens/ConverterScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { SplashScreen } from './src/components/SplashScreen';
import { ConversionCategory } from './src/types';

type Screen = 'home' | 'converter' | 'history';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedCategory, setSelectedCategory] = useState<ConversionCategory | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <SplashScreen onFinish={() => setShowSplash(false)} />
      </SafeAreaProvider>
    );
  }

  const renderScreen = () => {
    if (currentScreen === 'history') {
      return <HistoryScreen onBack={() => setCurrentScreen('home')} />;
    }

    if (currentScreen === 'converter' && selectedCategory) {
      return (
        <ConverterScreen
          category={selectedCategory}
          onBack={() => {
            setCurrentScreen('home');
            setSelectedCategory(null);
          }}
        />
      );
    }

    return (
      <HomeScreen
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentScreen('converter');
        }}
        onOpenHistory={() => setCurrentScreen('history')}
      />
    );
  };

  return <SafeAreaProvider>{renderScreen()}</SafeAreaProvider>;
}
