import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { NightSky } from '@/constants/theme';
import React from 'react';

type FilterBarProps = {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
};

export function FilterBar({ options, selected, onSelect }: FilterBarProps) {
  return (
    <View style={styles.root}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}>
        {options.map((option) => {
          const active = option === selected;
          return (
            <TouchableOpacity
              key={option}
              onPress={() => onSelect(option)}
              style={[styles.chip, active && styles.chipActive]}>
              <Text style={[styles.label, active && styles.labelActive]}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <LinearGradient
        pointerEvents="none"
        colors={['transparent', NightSky.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.edgeFade}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'relative',
  },
  edgeFade: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 32,
  },
  container: {
    gap: 8,
    paddingHorizontal: 16,
    paddingRight: 28,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: NightSky.backgroundElevated,
  },
  chipActive: {
    backgroundColor: NightSky.accent,
  },
  label: {
    color: NightSky.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  labelActive: {
    color: NightSky.background,
  },
});
