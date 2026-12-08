import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text } from 'react-native';

import { NightSky } from '@/constants/theme';

type BookingCtaProps = {
  totalPrice: number;
  onPress: () => void;
};

export function BookingCta({ totalPrice, onPress }: BookingCtaProps) {
  return (
    <Pressable
      style={styles.button}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}>
      <Text style={styles.priceText}>£{totalPrice} total</Text>
      <Text style={styles.ctaText}>Request to book</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: NightSky.accent,
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  priceText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 15,
  },
  ctaText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 15,
  },
});
