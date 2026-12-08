import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import React from 'react';

import { BookingCta } from '@/components/booking/booking-cta';
import { NightsStepper } from '@/components/booking/nights-stepper';
import { ImageCarousel } from '@/components/listings/image-carousel';
import { TrustPathChip } from '@/components/listings/trust-path-chip';
import { NightSky, Spacing } from '@/constants/theme';
import { listings } from '@/data/listings';
import { people } from '@/data/people';

const STAGGER_STEP = 180;
const fadeIn = (index: number) => FadeInDown.delay(index * STAGGER_STEP).duration(600);

export function generateStaticParams() {
  return listings.map((listing) => ({ id: listing.id }));
}

export default function ListingDetailScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const listing = listings.find((l) => l.id === id);
  const [nights, setNights] = useState(1);

  if (!listing) {
    return (
      <View style={styles.root}>
        <Text style={styles.notFound}>That listing isn&apos;t around anymore.</Text>
      </View>
    );
  }

  const host = people.find((p) => p.id === listing.hostId);
  const maxNights = Math.max(
    1,
    Math.round(
      (new Date(listing.availableTo).getTime() - new Date(listing.availableFrom).getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );
  const totalPrice = listing.pricePerNight * nights;

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={fadeIn(0)}>
          <ImageCarousel images={listing.images} aspectRatio={4 / 5} borderRadius={16} />
        </Animated.View>
        <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.body}>
          <Animated.View entering={fadeIn(1)} style={styles.titleBlock}>
            <Text style={styles.title}>{listing.title}</Text>
            <Text style={styles.neighborhood}>{listing.neighborhood}</Text>
          </Animated.View>

          <Animated.View entering={fadeIn(2)} style={styles.trustCard}>
            <Text style={styles.trustLabel}>How you&apos;re connected</Text>
            <TrustPathChip hostId={listing.hostId} size="large" />
          </Animated.View>

          <Animated.View entering={fadeIn(3)} style={styles.descriptionBlock}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{listing.description}</Text>
          </Animated.View>

          {host && (
            <Animated.View entering={fadeIn(4)}>
              <Pressable
                style={styles.hostRow}
                onPress={() => router.push({ pathname: '/host/[id]', params: { id: host.id } })}>
                <Image source={{ uri: host.avatarUrl }} style={styles.hostAvatar} />
                <View style={styles.hostInfo}>
                  <Text style={styles.hostName}>{host.name}</Text>
                  <Text style={styles.hostBio} numberOfLines={2}>
                    {host.bio}
                  </Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            </Animated.View>
          )}

          <Animated.View entering={fadeIn(5)}>
            <Text style={styles.dates}>
              Available {formatDate(listing.availableFrom)} – {formatDate(listing.availableTo)}
            </Text>
          </Animated.View>

          <Animated.View entering={fadeIn(6)}>
            <NightsStepper nights={nights} maxNights={maxNights} onChange={setNights} />
          </Animated.View>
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
          <BookingCta
            totalPrice={totalPrice}
            onPress={() =>
              router.push({
                pathname: '/payment/[id]',
                params: { id: listing.id, nights: String(nights), total: String(totalPrice) },
              })
            }
          />
        </View>
      </BlurView>
    </View>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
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
  backButton: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(6, 7, 13, 0.55)',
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
  body: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  titleBlock: {
    gap: Spacing.one,
  },
  title: {
    color: NightSky.text,
    fontSize: 24,
    fontWeight: '700',
  },
  neighborhood: {
    color: NightSky.textSecondary,
    fontSize: 14,
  },
  trustCard: {
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  descriptionBlock: {
    gap: 6,
  },
  sectionTitle: {
    color: NightSky.text,
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    color: NightSky.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  trustLabel: {
    color: NightSky.textSecondary,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 12,
  },
  hostAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  hostInfo: {
    flex: 1,
    gap: 2,
  },
  hostName: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '700',
  },
  hostBio: {
    color: NightSky.textSecondary,
    fontSize: 13,
  },
  chevron: {
    color: NightSky.textSecondary,
    fontSize: 20,
  },
  dates: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '600',
  },
  notFound: {
    color: NightSky.text,
    textAlign: 'center',
    marginTop: 80,
  },
});
