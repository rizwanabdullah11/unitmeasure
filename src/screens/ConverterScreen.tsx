import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { categories, getUnitsByCategory, convert } from '../data/units';
import { ConversionCategory, Unit } from '../types';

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
      </ScrollView>

      {/* Unit Pickers */}
      {renderUnitPicker(true, showFromPicker, setShowFromPicker, fromUnit, setFromUnit)}
      {renderUnitPicker(false, showToPicker, setShowToPicker, toUnit, setToUnit)}
    </SafeAreaView>
  );
};
