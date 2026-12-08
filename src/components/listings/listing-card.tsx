import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { NightSky, Spacing } from '@/constants/theme';
import { CURRENT_USER_ID } from '@/data/current-user';
import type { Listing } from '@/data/listings';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';
import { describeConnectionDegree, findTrustPath } from '@/lib/trust-path';
import React from 'react';

type ListingCardProps = {
  listing: Listing;
  index?: number;
  baseDelay?: number;
};

export function ListingCard({ listing, index = 0, baseDelay = 0 }: ListingCardProps) {
  const pressScale = useSharedValue(1);
  const [saved, setSaved] = useState(false);
  const host = people.find((p) => p.id === listing.hostId);
  const path = findTrustPath(vouches, CURRENT_USER_ID, listing.hostId);
  const hops = path ? path.length - 1 : null;
  const connectionLabel = hops ? describeConnectionDegree(hops) : null;

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  return (
    <Animated.View
      entering={FadeInUp.delay(baseDelay + index * 40)
        .springify()
        .damping(22)
        .stiffness(260)}>
      <Animated.View style={pressStyle}>
        <Pressable
          style={styles.card}
          onPressIn={() => {
            // eslint-disable-next-line react-hooks/immutability -- Reanimated SharedValue mutation, not React state
            pressScale.value = withTiming(0.97, { duration: 100 });
          }}
          onPressOut={() => {
            // eslint-disable-next-line react-hooks/immutability -- Reanimated SharedValue mutation, not React state
            pressScale.value = withTiming(1, { duration: 150 });
          }}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push({ pathname: '/listing/[id]', params: { id: listing.id } });
          }}>
          <View>
            <Image source={{ uri: listing.images[0] }} style={styles.image} contentFit="cover" />
            <View style={styles.topLeftBadges}>
              {listing.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>🔥 Popular choice</Text>
                </View>
              )}
              <View style={styles.priceBadge}>
                <Text style={styles.priceBadgeText}>£{listing.pricePerNight}/night</Text>
              </View>
            </View>
            <Pressable
              style={styles.heartButton}
              hitSlop={8}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSaved((current) => !current);
              }}>
              <Text style={[styles.heartIcon, saved && styles.heartIconSaved]}>
                {saved ? '♥' : '♡'}
              </Text>
              <Text style={[styles.heartCount, saved && styles.heartIconSaved]}>
                {listing.likes + (saved ? 1 : 0)}
              </Text>
            </Pressable>
          </View>

          <View style={styles.overlay}>
            <Text style={styles.title} numberOfLines={1}>
              {listing.title}
            </Text>
            <View style={styles.metaRow}>
              <Text style={styles.neighborhood}>{listing.neighborhood}</Text>
              <Text style={styles.metaDivider}>·</Text>
              <Text style={styles.calendarIcon}>📅</Text>
              <Text style={styles.dates}>
                {formatDate(listing.availableFrom)} – {formatDate(listing.availableTo)}
              </Text>
            </View>

            {host && (
              <>
                <View style={styles.divider} />
                <View style={styles.hostRow}>
                  <Image source={{ uri: host.avatarUrl }} style={styles.hostAvatar} />
                  <View>
                    <Text style={styles.hostName}>{host.name}</Text>
                    {connectionLabel && (
                      <Text style={styles.connectionLabel}>{connectionLabel}</Text>
                    )}
                  </View>
                </View>
              </>
            )}

            {listing.reviews[0] && (
              <Text style={styles.review} numberOfLines={2}>
                &ldquo;{listing.reviews[0].quote}&rdquo; — {listing.reviews[0].author}
              </Text>
            )}
          </View>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 10,
  },
  topLeftBadges: {
    position: 'absolute',
    left: 12,
    top: 12,
    gap: 6,
    alignItems: 'flex-start',
  },
  priceBadge: {
    backgroundColor: 'rgba(6, 7, 13, 0.6)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  priceBadgeText: {
    color: NightSky.text,
    fontSize: 13,
    fontWeight: '700',
  },
  popularBadge: {
    backgroundColor: NightSky.accent,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  popularBadgeText: {
    color: NightSky.background,
    fontSize: 11,
    fontWeight: '700',
  },
  heartButton: {
    position: 'absolute',
    right: 12,
    top: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 32,
    borderRadius: 16,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(6, 7, 13, 0.6)',
  },
  heartIcon: {
    color: NightSky.text,
    fontSize: 15,
  },
  heartCount: {
    color: NightSky.text,
    fontSize: 13,
    fontWeight: '600',
  },
  heartIconSaved: {
    color: '#E0556B',
  },
  overlay: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 16,
    gap: 4,
  },
  title: {
    color: NightSky.text,
    fontSize: 18,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  neighborhood: {
    color: NightSky.textSecondary,
    fontSize: 13,
  },
  metaDivider: {
    color: NightSky.textSecondary,
    fontSize: 13,
  },
  calendarIcon: {
    fontSize: 12,
  },
  dates: {
    color: NightSky.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: NightSky.edgeDim,
    marginTop: 12,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  hostAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  hostName: {
    color: NightSky.text,
    fontSize: 13,
    fontWeight: '700',
  },
  connectionLabel: {
    color: NightSky.accent,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
  review: {
    color: NightSky.textSecondary,
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 10,
    lineHeight: 16,
  },
});
