import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

import { CardBrandIcon } from '@/components/payment/card-brand-icon';
import { NightSky } from '@/constants/theme';
import type { PaymentMethod } from '@/data/payment-methods';

type PaymentCardPreviewProps = {
  card: PaymentMethod;
};

export function PaymentCardPreview({ card }: PaymentCardPreviewProps) {
  return (
    <View style={styles.card}>
      <LinearGradient
        colors={[NightSky.backgroundElevated, NightSky.backgroundCard, '#1B1030']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.chip} />
      <Text style={styles.number}>•••• •••• •••• {card.last4}</Text>
      <View style={styles.footerRow}>
        <View>
          <Text style={styles.label}>Card holder</Text>
          <Text style={styles.value}>{card.holder}</Text>
        </View>
        <View style={styles.brandSlot}>
          <CardBrandIcon brand={card.brand} size="large" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    height: 180,
    justifyContent: 'space-between',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: NightSky.edgeDim,
  },
  chip: {
    width: 36,
    height: 26,
    borderRadius: 6,
    backgroundColor: NightSky.accentGlow,
    opacity: 0.85,
  },
  number: {
    color: NightSky.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  label: {
    color: NightSky.textSecondary,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  brandSlot: {
    alignItems: 'flex-end',
  },
});
