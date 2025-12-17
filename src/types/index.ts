// Unit types for the converter app
export type ConversionCategory = 
  | 'length' 
  | 'weight' 
  | 'temperature' 
  | 'area' 
  | 'volume' 
  | 'time';

export interface Unit {
  name: string;
  symbol: string;
  toBase: (value: number) => number;  // Convert to base unit
  fromBase: (value: number) => number; // Convert from base unit
}

export interface ConversionResult {
  fromValue: number;
  toValue: number;
  fromUnit: string;
  toUnit: string;
  category: ConversionCategory;
  timestamp: Date;
}

export interface CategoryInfo {
  id: ConversionCategory;
  name: string;
  icon: string;
  color: string;
}
