import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

type CardBrandIconProps = {
  brand: string;
  size?: 'small' | 'large';
};

export function CardBrandIcon({ brand, size = 'small' }: CardBrandIconProps) {
  const large = size === 'large';

  if (brand === 'Mastercard') {
    return (
      <View style={[styles.mcContainer, large && styles.mcContainerLarge]}>
        <View style={[styles.mcCircle, styles.mcCircleRed, large && styles.mcCircleLarge]} />
        <View
          style={[
            styles.mcCircle,
            styles.mcCircleYellow,
            large && styles.mcCircleLarge,
            large ? styles.mcCircleYellowOffsetLarge : styles.mcCircleYellowOffset,
          ]}
        />
      </View>
    );
  }

  if (brand === 'Visa') {
    return (
      <Text style={[styles.visaText, large && styles.visaTextLarge]}>VISA</Text>
    );
  }

  return <Text style={[styles.visaText, large && styles.visaTextLarge]}>{brand}</Text>;
}

const styles = StyleSheet.create({
  mcContainer: {
    width: 32,
    height: 20,
    justifyContent: 'center',
  },
  mcContainerLarge: {
    width: 44,
    height: 28,
  },
  mcCircle: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  mcCircleLarge: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  mcCircleRed: {
    left: 0,
    backgroundColor: '#EB5757',
  },
  mcCircleYellow: {
    backgroundColor: '#F2B84B',
    opacity: 0.9,
  },
  mcCircleYellowOffset: {
    left: 12,
  },
  mcCircleYellowOffsetLarge: {
    left: 16,
  },
  visaText: {
    color: '#F4F1E8',
    fontSize: 14,
    fontWeight: '800',
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  visaTextLarge: {
    fontSize: 20,
  },
});
