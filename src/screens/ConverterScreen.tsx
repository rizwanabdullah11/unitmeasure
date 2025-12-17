import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { categories, getUnitsByCategory, convert } from '../data/units';
import { ConversionCategory, Unit, ConversionResult } from '../types';

const HISTORY_KEY = 'conversion_history';

const saveToHistory = async (conversion: ConversionResult): Promise<void> => {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    const history: ConversionResult[] = data ? JSON.parse(data) : [];
    const updated = [conversion, ...history].slice(0, 50);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving:', error);
  }
};

interface Props {
  category: ConversionCategory;
  onBack: () => void;
}

export const ConverterScreen: React.FC<Props> = ({ category, onBack }) => {
  const categoryInfo = categories.find((c) => c.id === category)!;
  const units = getUnitsByCategory(category);
  
  const [inputValue, setInputValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<Unit>(units[0]);
  const [toUnit, setToUnit] = useState<Unit>(units[1]);
  const [result, setResult] = useState<string>('');
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  useEffect(() => {
    calculateResult();
  }, [inputValue, fromUnit, toUnit]);

  const calculateResult = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult('');
      return;
    }
    const converted = convert(value, fromUnit, toUnit);
    setResult(converted.toFixed(6).replace(/\.?0+$/, ''));
  };

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  const renderUnitPicker = (
    isFrom: boolean,
    show: boolean,
    setShow: (v: boolean) => void,
    selectedUnit: Unit,
    setUnit: (u: Unit) => void
  ) => {
    if (!show) return null;
    return (
      <View style={styles.pickerOverlay}>
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerTitle}>Select Unit</Text>
          <ScrollView style={styles.pickerScroll}>
            {units.map((unit) => (
              <TouchableOpacity
                key={unit.symbol}
                style={[
                  styles.pickerItem,
                  selectedUnit.symbol === unit.symbol && styles.pickerItemSelected,
                ]}
                onPress={() => {
                  setUnit(unit);
                  setShow(false);
                }}
              >
                <Text style={[
                  styles.pickerItemText,
                  selectedUnit.symbol === unit.symbol && styles.pickerItemTextSelected,
                ]}>
                  {unit.name} ({unit.symbol})
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <TouchableOpacity style={styles.pickerClose} onPress={() => setShow(false)}>
            <Text style={styles.pickerCloseText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };


  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: categoryInfo.color }]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerIcon}>{categoryInfo.icon}</Text>
        <Text style={styles.headerTitle}>{categoryInfo.name} Converter</Text>
      </View>

      <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
        {/* From Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>From</Text>
          <TouchableOpacity
            style={styles.unitSelector}
            onPress={() => setShowFromPicker(true)}
          >
            <Text style={styles.unitText}>{fromUnit.name}</Text>
            <Text style={styles.unitSymbol}>{fromUnit.symbol}</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={setInputValue}
            keyboardType="numeric"
            placeholder="Enter value"
            placeholderTextColor="#666"
          />
        </View>

        {/* Swap Button */}
        <TouchableOpacity style={styles.swapButton} onPress={swapUnits}>
          <Text style={styles.swapText}>⇅ Swap</Text>
        </TouchableOpacity>

        {/* To Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>To</Text>
          <TouchableOpacity
            style={styles.unitSelector}
            onPress={() => setShowToPicker(true)}
          >
            <Text style={styles.unitText}>{toUnit.name}</Text>
            <Text style={styles.unitSymbol}>{toUnit.symbol}</Text>
          </TouchableOpacity>
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>{result || '0'}</Text>
            <Text style={styles.resultUnit}>{toUnit.symbol}</Text>
          </View>
        </View>

        {/* Formula Display */}
        <View style={styles.formulaContainer}>
          <Text style={styles.formulaTitle}>Conversion</Text>
          <Text style={styles.formulaText}>
            {inputValue || '0'} {fromUnit.symbol} = {result || '0'} {toUnit.symbol}
          </Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.7}
          onPress={() => {
            Keyboard.dismiss();
            const value = parseFloat(inputValue);
            if (!isNaN(value) && result) {
              saveToHistory({
                id: Date.now().toString(),
                fromValue: value,
                toValue: parseFloat(result),
                fromUnit: fromUnit.name,
                toUnit: toUnit.name,
                fromUnitSymbol: fromUnit.symbol,
                toUnitSymbol: toUnit.symbol,
                category,
                timestamp: new Date().toISOString(),
              }).then(() => {
                Alert.alert('Saved!', 'Conversion saved to history');
              });
            } else {
              Alert.alert('Error', 'Please enter a valid number');
            }
          }}
        >
          <Text style={styles.saveText}>💾 Save to History</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Unit Pickers */}
      {renderUnitPicker(true, showFromPicker, setShowFromPicker, fromUnit, setFromUnit)}
      {renderUnitPicker(false, showToPicker, setShowToPicker, toUnit, setToUnit)}
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 50,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    backgroundColor: '#16213e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#a0a0a0',
    marginBottom: 12,
  },
  unitSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0f3460',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  unitText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
  },
  unitSymbol: {
    fontSize: 16,
    color: '#a0a0a0',
  },
  input: {
    backgroundColor: '#0f3460',
    padding: 16,
    borderRadius: 12,
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
  },
  swapButton: {
    alignSelf: 'center',
    backgroundColor: '#e94560',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    marginVertical: 8,
  },
  swapText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f3460',
    padding: 16,
    borderRadius: 12,
  },
  resultText: {
    fontSize: 28,
    color: '#4CAF50',
    fontWeight: 'bold',
    marginRight: 8,
  },
  resultUnit: {
    fontSize: 18,
    color: '#a0a0a0',
  },
  formulaContainer: {
    backgroundColor: '#16213e',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  formulaTitle: {
    fontSize: 14,
    color: '#a0a0a0',
    marginBottom: 8,
  },
  formulaText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
  },
  pickerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerContainer: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 20,
    width: '85%',
    maxHeight: '70%',
  },
  pickerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  pickerScroll: {
    maxHeight: 300,
  },
  pickerItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#0f3460',
  },
  pickerItemSelected: {
    backgroundColor: '#e94560',
  },
  pickerItemText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  pickerItemTextSelected: {
    fontWeight: 'bold',
  },
  pickerClose: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#e94560',
    borderRadius: 12,
    alignItems: 'center',
  },
  pickerCloseText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});