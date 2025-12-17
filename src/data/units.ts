import { Unit, CategoryInfo, ConversionCategory } from '../types';

// Category information with icons and colors
export const categories: CategoryInfo[] = [
  { id: 'length', name: 'Length', icon: '📏', color: '#4CAF50' },
  { id: 'weight', name: 'Weight', icon: '⚖️', color: '#2196F3' },
  { id: 'temperature', name: 'Temperature', icon: '🌡️', color: '#FF5722' },
  { id: 'area', name: 'Area', icon: '📐', color: '#9C27B0' },
  { id: 'volume', name: 'Volume', icon: '🧪', color: '#00BCD4' },
  { id: 'time', name: 'Time', icon: '⏱️', color: '#FF9800' },
];

// Length units (base: meter)
export const lengthUnits: Unit[] = [
  { name: 'Meter', symbol: 'm', toBase: (v) => v, fromBase: (v) => v },
  { name: 'Kilometer', symbol: 'km', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { name: 'Centimeter', symbol: 'cm', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
  { name: 'Millimeter', symbol: 'mm', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: 'Feet', symbol: 'ft', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  { name: 'Inch', symbol: 'in', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
  { name: 'Mile', symbol: 'mi', toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
  { name: 'Yard', symbol: 'yd', toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
];

// Weight units (base: kilogram)
export const weightUnits: Unit[] = [
  { name: 'Kilogram', symbol: 'kg', toBase: (v) => v, fromBase: (v) => v },
  { name: 'Gram', symbol: 'g', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: 'Milligram', symbol: 'mg', toBase: (v) => v / 1000000, fromBase: (v) => v * 1000000 },
  { name: 'Pound', symbol: 'lb', toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
  { name: 'Ounce', symbol: 'oz', toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
  { name: 'Ton', symbol: 't', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
];

// Temperature units (special handling - not using base conversion)
export const temperatureUnits: Unit[] = [
  { name: 'Celsius', symbol: '°C', toBase: (v) => v, fromBase: (v) => v },
  { name: 'Fahrenheit', symbol: '°F', toBase: (v) => (v - 32) * 5/9, fromBase: (v) => v * 9/5 + 32 },
  { name: 'Kelvin', symbol: 'K', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
];

// Area units (base: square meter)
export const areaUnits: Unit[] = [
  { name: 'Square Meter', symbol: 'm²', toBase: (v) => v, fromBase: (v) => v },
  { name: 'Square Kilometer', symbol: 'km²', toBase: (v) => v * 1000000, fromBase: (v) => v / 1000000 },
  { name: 'Square Feet', symbol: 'ft²', toBase: (v) => v * 0.092903, fromBase: (v) => v / 0.092903 },
  { name: 'Acre', symbol: 'ac', toBase: (v) => v * 4046.86, fromBase: (v) => v / 4046.86 },
  { name: 'Hectare', symbol: 'ha', toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
];


// Volume units (base: liter)
export const volumeUnits: Unit[] = [
  { name: 'Liter', symbol: 'L', toBase: (v) => v, fromBase: (v) => v },
  { name: 'Milliliter', symbol: 'mL', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: 'Gallon (US)', symbol: 'gal', toBase: (v) => v * 3.78541, fromBase: (v) => v / 3.78541 },
  { name: 'Cubic Meter', symbol: 'm³', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { name: 'Cup', symbol: 'cup', toBase: (v) => v * 0.236588, fromBase: (v) => v / 0.236588 },
];

// Time units (base: second)
export const timeUnits: Unit[] = [
  { name: 'Second', symbol: 's', toBase: (v) => v, fromBase: (v) => v },
  { name: 'Minute', symbol: 'min', toBase: (v) => v * 60, fromBase: (v) => v / 60 },
  { name: 'Hour', symbol: 'hr', toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
  { name: 'Day', symbol: 'day', toBase: (v) => v * 86400, fromBase: (v) => v / 86400 },
  { name: 'Week', symbol: 'wk', toBase: (v) => v * 604800, fromBase: (v) => v / 604800 },
];

// Get units by category
export const getUnitsByCategory = (category: ConversionCategory): Unit[] => {
  switch (category) {
    case 'length': return lengthUnits;
    case 'weight': return weightUnits;
    case 'temperature': return temperatureUnits;
    case 'area': return areaUnits;
    case 'volume': return volumeUnits;
    case 'time': return timeUnits;
    default: return lengthUnits;
  }
};

// Convert between units
export const convert = (value: number, fromUnit: Unit, toUnit: Unit): number => {
  const baseValue = fromUnit.toBase(value);
  return toUnit.fromBase(baseValue);
};
