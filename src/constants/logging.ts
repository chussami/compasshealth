import { Ionicons } from '@expo/vector-icons';
import type { Href } from 'expo-router';

export type LogCategory = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  href: Href;
};

/** The five logging flows, shown as quick actions on Home and elsewhere. */
export const LOG_CATEGORIES: LogCategory[] = [
  { key: 'symptoms', label: 'Symptoms', icon: 'pulse', color: '#E5484D', href: '/symptoms' },
  { key: 'medication', label: 'Medication', icon: 'medkit', color: '#4BB8F0', href: '/medication' },
  { key: 'food', label: 'Food', icon: 'restaurant', color: '#30A46C', href: '/food' },
  { key: 'sleep', label: 'Sleep', icon: 'moon', color: '#6E56CF', href: '/sleep' },
  { key: 'stress', label: 'Stress', icon: 'flash', color: '#F7860B', href: '/stress' },
];
