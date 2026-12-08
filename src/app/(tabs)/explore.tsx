import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import React from 'react';

import { FilterBar } from '@/components/listings/filter-bar';
import { ListingCard } from '@/components/listings/listing-card';
import { BottomTabInset, NightSky, Spacing } from '@/constants/theme';
import { listings } from '@/data/listings';

const ALL = 'All neighborhoods';

const STAGGER_STEP = 300;
const HEADER_STEPS = 3;
const fadeIn = (index: number) => FadeInDown.delay(index * STAGGER_STEP).duration(600);

export default function ListingsScreen() {
  const insets = useSafeAreaInsets();
  const neighborhoods = useMemo(
    () => [ALL, ...Array.from(new Set(listings.map((l) => l.neighborhood)))],
    []
  );
  const [selected, setSelected] = useState(ALL);

  const filtered = useMemo(
    () => (selected === ALL ? listings : listings.filter((l) => l.neighborhood === selected)),
    [selected]
  );

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[NightSky.background, NightSky.backgroundElevated]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: BottomTabInset + insets.bottom + Spacing.four },
          ]}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <View style={[styles.header, { paddingTop: insets.top + Spacing.two }]}>
                <Animated.Text entering={fadeIn(0)} style={styles.title}>
                  Listings
                </Animated.Text>
                <Animated.Text entering={fadeIn(1)} style={styles.subtitle}>
                  Every home here is one trusted hop away.
                </Animated.Text>
              </View>
              <Animated.View entering={fadeIn(2)}>
                <FilterBar options={neighborhoods} selected={selected} onSelect={setSelected} />
              </Animated.View>
            </View>
          }
          renderItem={({ item, index }) => (
            <ListingCard listing={item} index={index} baseDelay={HEADER_STEPS * STAGGER_STEP} />
          )}
        />
      </SafeAreaView>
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
  listHeader: {
    gap: Spacing.three,
    marginBottom: Spacing.three,
  },
  header: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.one,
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
  },
});
