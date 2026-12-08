import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';

import { SuccessCheck } from '@/components/booking/success-check';
import { ConfettiBurst, ConfettiRain } from '@/components/confetti';
import { CardBrandIcon } from '@/components/payment/card-brand-icon';
import { PaymentCardPreview } from '@/components/payment/payment-card-preview';
import { SlideToPay } from '@/components/payment/slide-to-pay';
import { NightSky, Spacing } from '@/constants/theme';
import { listings } from '@/data/listings';
import { paymentMethods } from '@/data/payment-methods';
import { people } from '@/data/people';

type PaymentStatus = 'idle' | 'processing' | 'success';

export function generateStaticParams() {
  return listings.map((listing) => ({ id: listing.id }));
}

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const { id, nights: nightsParam, total: totalParam } = useLocalSearchParams<{
    id: string;
    nights?: string;
    total?: string;
  }>();
  const listing = listings.find((l) => l.id === id);
  const nights = Number(nightsParam) || 1;
  const total = Number(totalParam) || listing?.pricePerNight || 0;

  const [selectedCardId, setSelectedCardId] = useState(paymentMethods[0]?.id);
  const [status, setStatus] = useState<PaymentStatus>('idle');
  const [showConfetti, setShowConfetti] = useState(false);

  if (!listing) {
    return (
      <View style={styles.root}>
        <Text style={styles.notFound}>That listing isn&apos;t around anymore.</Text>
      </View>
    );
  }

  const host = people.find((p) => p.id === listing.hostId);
  const selectedCard =
    paymentMethods.find((c) => c.id === selectedCardId) ?? paymentMethods[0];

  const pay = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStatus('processing');
    setTimeout(() => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setStatus('success');
      setShowConfetti(true);
    }, 900);
  };

  if (status === 'success') {
    return (
      <View style={styles.root}>
        <Image
          source={{ uri: listing.images[0] }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        <LinearGradient
          colors={['rgba(6,7,13,0.75)', NightSky.backgroundElevated, NightSky.background]}
          locations={[0, 0.5, 0.9]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.successRoot}>
          <SuccessCheck />
          <Text style={styles.successTitle}>Booked!</Text>
          <Text style={styles.successSubtitle}>
            {nights} {nights === 1 ? 'night' : 'nights'} booked — {host?.name ?? 'your host'}{' '}
            can&apos;t wait to host you.
          </Text>
        </View>
        <View style={[styles.doneBar, { paddingBottom: insets.bottom + Spacing.three }]}>
          <Pressable style={styles.doneButton} onPress={() => router.dismissTo('/')}>
            <Text style={styles.doneButtonText}>Done</Text>
          </Pressable>
        </View>
        <ConfettiRain />
        {showConfetti && <ConfettiBurst onDone={() => setShowConfetti(false)} />}
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.body}>
          <Text style={[styles.title, { marginTop: insets.top + 56 }]}>Payment</Text>

          {selectedCard && <PaymentCardPreview card={selectedCard} />}

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle} numberOfLines={1}>
              {listing.title}
            </Text>
            <Text style={styles.summaryLine}>
              {nights} {nights === 1 ? 'night' : 'nights'} · £{listing.pricePerNight}/night
            </Text>
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>£{total}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Payment method</Text>
          <View style={styles.cardsList}>
            {paymentMethods.map((card) => {
              const selected = card.id === selectedCardId;
              return (
                <Pressable
                  key={card.id}
                  style={[styles.cardRow, selected && styles.cardRowSelected]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setSelectedCardId(card.id);
                  }}>
                  <View style={styles.cardBrand}>
                    <CardBrandIcon brand={card.brand} />
                  </View>
                  <Text style={styles.cardNumber}>•••• {card.last4}</Text>
                  <View style={[styles.radio, selected && styles.radioSelected]} />
                </Pressable>
              );
            })}
          </View>
        </SafeAreaView>
      </ScrollView>
      <Pressable
        style={[styles.backButton, { top: insets.top + 8 }]}
        onPress={() => router.back()}
        hitSlop={8}>
        <Text style={styles.backButtonIcon}>‹</Text>
      </Pressable>
      <BlurView intensity={40} tint="dark" style={styles.floatingBar}>
        <View style={[styles.floatingBarContent, { paddingBottom: insets.bottom + Spacing.two }]}>
          <SlideToPay total={total} processing={status === 'processing'} onComplete={pay} />
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: NightSky.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 110,
  },
  body: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  title: {
    color: NightSky.text,
    fontSize: 24,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 16,
    gap: 4,
  },
  summaryTitle: {
    color: NightSky.text,
    fontSize: 16,
    fontWeight: '700',
  },
  summaryLine: {
    color: NightSky.textSecondary,
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: NightSky.edgeDim,
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: NightSky.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  totalValue: {
    color: NightSky.text,
    fontSize: 20,
    fontWeight: '700',
  },
  sectionTitle: {
    color: NightSky.text,
    fontSize: 16,
    fontWeight: '700',
  },
  cardsList: {
    gap: Spacing.two,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  cardRowSelected: {
    borderColor: NightSky.accent,
  },
  cardBrand: {
    backgroundColor: NightSky.backgroundElevated,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardNumber: {
    flex: 1,
    color: NightSky.textSecondary,
    fontSize: 14,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: NightSky.edgeDim,
  },
  radioSelected: {
    borderColor: NightSky.accent,
    backgroundColor: NightSky.accent,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: NightSky.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonIcon: {
    color: NightSky.text,
    fontSize: 22,
    fontWeight: '700',
    marginLeft: -2,
  },
  floatingBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  floatingBarContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  successRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.five,
  },
  successTitle: {
    color: NightSky.text,
    fontSize: 28,
    fontWeight: '700',
  },
  successSubtitle: {
    color: NightSky.textSecondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  doneBar: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  doneButton: {
    backgroundColor: NightSky.accent,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  doneButtonText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 16,
  },
  notFound: {
    color: NightSky.text,
    textAlign: 'center',
    marginTop: 80,
  },
});
