import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '../data/units';
import { ConversionCategory } from '../types';

interface Props {
  onSelectCategory: (category: ConversionCategory) => void;
  onOpenHistory: () => void;
}

export const HomeScreen: React.FC<Props> = ({ onSelectCategory, onOpenHistory }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Unit Converter</Text>
          <TouchableOpacity onPress={onOpenHistory} style={styles.historyBtn}>
            <Text style={styles.historyIcon}>📋</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>Select a category to convert</Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[styles.card, { backgroundColor: category.color }]}
            onPress={() => onSelectCategory(category.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardIcon}>{category.icon}</Text>
            <Text style={styles.cardTitle}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    padding: 24,
    paddingTop: 40,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  historyBtn: {
    padding: 8,
    backgroundColor: '#16213e',
    borderRadius: 12,
  },
  historyIcon: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0a0',
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    justifyContent: 'space-between',
  },
  card: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
});
