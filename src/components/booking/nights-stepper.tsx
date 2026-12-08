import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { NightSky } from '@/constants/theme';

type NightsStepperProps = {
  nights: number;
  maxNights: number;
  onChange: (nights: number) => void;
};

export function NightsStepper({ nights, maxNights, onChange }: NightsStepperProps) {
  const decrement = () => {
    if (nights <= 1) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onChange(nights - 1);
  };

  const increment = () => {
    if (nights >= maxNights) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onChange(nights + 1);
  };

  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.label}>Nights</Text>
        <Text style={styles.sublabel}>Up to {maxNights} available</Text>
      </View>
      <View style={styles.stepper}>
        <Pressable
          style={[styles.button, nights <= 1 && styles.buttonDisabled]}
          onPress={decrement}
          disabled={nights <= 1}>
          <Text style={styles.buttonText}>–</Text>
        </Pressable>
        <Text style={styles.count}>{nights}</Text>
        <Pressable
          style={[styles.button, nights >= maxNights && styles.buttonDisabled]}
          onPress={increment}
          disabled={nights >= maxNights}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 16,
  },
  label: {
    color: NightSky.text,
    fontSize: 15,
    fontWeight: '700',
  },
  sublabel: {
    color: NightSky.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  button: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: NightSky.backgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.35,
  },
  buttonText: {
    color: NightSky.text,
    fontSize: 18,
    fontWeight: '700',
  },
  count: {
    color: NightSky.text,
    fontSize: 16,
    fontWeight: '700',
    minWidth: 16,
    textAlign: 'center',
  },
});
