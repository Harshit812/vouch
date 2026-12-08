import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';

import { TrustPathChip } from '@/components/listings/trust-path-chip';
import { NightSky, Spacing } from '@/constants/theme';
import { CURRENT_USER_ID } from '@/data/current-user';
import { listings } from '@/data/listings';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';
import {
  computeHostResponseStats,
  findIncomingVouch,
  formatMemberSince,
} from '@/lib/host-stats';

export function generateStaticParams() {
  return people.map((person) => ({ id: person.id }));
}

export default function HostProfileScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = people.find((p) => p.id === id);

  if (!person) {
    return (
      <View style={styles.root}>
        <Text style={styles.notFound}>That member isn&apos;t around anymore.</Text>
      </View>
    );
  }

  const vouchedInCount = vouches.filter((v) => v.from === person.id).length;
  const hostListings = listings.filter((l) => l.hostId === person.id);
  const isSelf = person.id === CURRENT_USER_ID;

  const incomingVouch = findIncomingVouch(vouches, person.id);
  const voucher = incomingVouch ? people.find((p) => p.id === incomingVouch.from) : undefined;
  const memberSince = incomingVouch ? formatMemberSince(incomingVouch.since) : undefined;
  const responseStats = person.isHost ? computeHostResponseStats(person.id) : null;

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <SafeAreaView
          edges={['left', 'right', 'bottom']}
          style={[styles.body, { paddingTop: insets.top + 56 }]}>
          <View style={styles.headerBlock}>
            <Image source={{ uri: person.avatarUrl }} style={styles.avatar} />
            <View style={styles.nameRow}>
              <Text style={styles.name}>{person.name}</Text>
              {person.isHost && <Text style={styles.hostBadge}>HOST</Text>}
            </View>
            {person.neighborhood && <Text style={styles.neighborhood}>{person.neighborhood}</Text>}
          </View>

          <Text style={styles.bio}>{person.bio}</Text>

          <View style={styles.infoGrid}>
            {memberSince && (
              <View style={styles.infoCell}>
                <Text style={styles.infoLabel}>Member since</Text>
                <Text style={styles.infoValue}>{memberSince}</Text>
              </View>
            )}
            {voucher && !isSelf && (
              <View style={styles.infoCell}>
                <Text style={styles.infoLabel}>Vouched in by</Text>
                <Text style={styles.infoValue}>{voucher.name}</Text>
              </View>
            )}
            <View style={styles.infoCell}>
              <Text style={styles.infoLabel}>Instagram</Text>
              <Text style={styles.infoValue}>@{person.instagram}</Text>
            </View>
            {responseStats && (
              <View style={styles.infoCell}>
                <Text style={styles.infoLabel}>Responds</Text>
                <Text style={styles.infoValue}>
                  {responseStats.time} · {responseStats.rate}%
                </Text>
              </View>
            )}
          </View>

          {!isSelf && (
            <View style={styles.trustCard}>
              <Text style={styles.trustLabel}>How you&apos;re connected</Text>
              <TrustPathChip hostId={person.id} size="large" />
            </View>
          )}

          <View style={styles.statRow}>
            <View style={styles.statChip}>
              <Text style={styles.statValue}>{vouchedInCount}</Text>
              <Text style={styles.statLabel}>vouched in</Text>
            </View>
            {person.isHost && (
              <View style={styles.statChip}>
                <Text style={styles.statValue}>{hostListings.length}</Text>
                <Text style={styles.statLabel}>
                  {hostListings.length === 1 ? 'home listed' : 'homes listed'}
                </Text>
              </View>
            )}
          </View>

          {hostListings.length > 0 && (
            <View style={styles.listingsSection}>
              <Text style={styles.sectionTitle}>Listings by {person.name.split(' ')[0]}</Text>
              {hostListings.map((listing) => (
                <Pressable
                  key={listing.id}
                  style={styles.listingRow}
                  onPress={() =>
                    router.push({ pathname: '/listing/[id]', params: { id: listing.id } })
                  }>
                  <Image source={{ uri: listing.images[0] }} style={styles.listingThumb} />
                  <View style={styles.listingInfo}>
                    <Text style={styles.listingTitle} numberOfLines={1}>
                      {listing.title}
                    </Text>
                    <Text style={styles.listingPrice}>£{listing.pricePerNight}/night</Text>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </Pressable>
              ))}
            </View>
          )}
        </SafeAreaView>
      </ScrollView>
      <Pressable
        style={[styles.backButton, { top: insets.top + 8 }]}
        onPress={() => router.back()}
        hitSlop={8}>
        <Text style={styles.backButtonIcon}>‹</Text>
      </Pressable>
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
  },
  body: {
    padding: Spacing.four,
    gap: Spacing.three,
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
  headerBlock: {
    alignItems: 'center',
    gap: 6,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: NightSky.accentGlow,
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    color: NightSky.text,
    fontSize: 22,
    fontWeight: '700',
  },
  hostBadge: {
    color: NightSky.background,
    backgroundColor: NightSky.accent,
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
  },
  neighborhood: {
    color: NightSky.textSecondary,
    fontSize: 14,
  },
  bio: {
    color: NightSky.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  infoCell: {
    flexBasis: '47%',
    flexGrow: 1,
    backgroundColor: NightSky.backgroundElevated,
    borderRadius: 14,
    padding: 12,
    gap: 2,
  },
  infoLabel: {
    color: NightSky.textSecondary,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '600',
  },
  trustCard: {
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  trustLabel: {
    color: NightSky.textSecondary,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statRow: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  statChip: {
    flex: 1,
    backgroundColor: NightSky.backgroundElevated,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    color: NightSky.text,
    fontSize: 20,
    fontWeight: '700',
  },
  statLabel: {
    color: NightSky.textSecondary,
    fontSize: 12,
  },
  listingsSection: {
    gap: Spacing.two,
  },
  sectionTitle: {
    color: NightSky.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  listingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 14,
    padding: 10,
  },
  listingThumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  listingInfo: {
    flex: 1,
    gap: 2,
  },
  listingTitle: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '600',
  },
  listingPrice: {
    color: NightSky.textSecondary,
    fontSize: 12,
  },
  chevron: {
    color: NightSky.textSecondary,
    fontSize: 20,
  },
  notFound: {
    color: NightSky.text,
    textAlign: 'center',
    marginTop: 80,
  },
});
