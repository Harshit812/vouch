import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';

import { CardBrandIcon } from '@/components/payment/card-brand-icon';
import { BottomTabInset, NightSky, Spacing } from '@/constants/theme';
import { bookings, type Booking } from '@/data/bookings';
import { listings } from '@/data/listings';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BookingsScreen() {
  const insets = useSafeAreaInsets();

  const sorted = useMemo(
    () =>
      [...bookings].sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime()),
    []
  );

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[NightSky.background, NightSky.backgroundElevated]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
        <FlatList
          data={sorted}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: BottomTabInset + insets.bottom + Spacing.four },
          ]}
          ListHeaderComponent={
            <View style={[styles.header, { paddingTop: insets.top + Spacing.two }]}>
              <Text style={styles.title}>Trips</Text>
              <Text style={styles.subtitle}>Everywhere you&apos;ve stayed through the club.</Text>
            </View>
          }
          renderItem={({ item }) => <BookingRow booking={item} />}
        />
      </SafeAreaView>
    </View>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  const listing = listings.find((l) => l.id === booking.listingId);
  if (!listing) return null;

  return (
    <View style={styles.row}>
      <Image source={{ uri: listing.images[0] }} style={styles.thumb} />
      <View style={styles.rowInfo}>
        <View style={styles.rowTopLine}>
          <Text style={styles.rowTitle} numberOfLines={1}>
            {listing.title}
          </Text>
          <View
            style={[
              styles.statusBadge,
              booking.status === 'upcoming' && styles.statusBadgeUpcoming,
            ]}>
            <Text
              style={[
                styles.statusText,
                booking.status === 'upcoming' && styles.statusTextUpcoming,
              ]}>
              {booking.status === 'upcoming' ? 'Upcoming' : 'Completed'}
            </Text>
          </View>
        </View>
        <Text style={styles.rowDates}>
          {formatDate(booking.checkIn)} – {formatDate(booking.checkOut)} · {booking.nights}{' '}
          {booking.nights === 1 ? 'night' : 'nights'}
        </Text>
        <View style={styles.rowFooter}>
          <View style={styles.cardInfo}>
            <CardBrandIcon brand={booking.cardBrand} />
            <Text style={styles.cardNumber}>•••• {booking.cardLast4}</Text>
          </View>
          <Text style={styles.total}>£{booking.total}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: NightSky.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  title: {
    color: NightSky.text,
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: NightSky.textSecondary,
    fontSize: 14,
  },
  listContent: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 12,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  rowInfo: {
    flex: 1,
    gap: 4,
  },
  rowTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowTitle: {
    flex: 1,
    color: NightSky.text,
    fontSize: 15,
    fontWeight: '700',
  },
  statusBadge: {
    backgroundColor: NightSky.backgroundElevated,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusBadgeUpcoming: {
    backgroundColor: 'rgba(124, 224, 184, 0.16)',
  },
  statusText: {
    color: NightSky.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  statusTextUpcoming: {
    color: NightSky.success,
  },
  rowDates: {
    color: NightSky.textSecondary,
    fontSize: 12,
  },
  rowFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardNumber: {
    color: NightSky.textSecondary,
    fontSize: 12,
  },
  total: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '700',
  },
});
