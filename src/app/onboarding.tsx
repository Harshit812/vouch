import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import React from 'react';

import { InviteCodeInput } from '@/components/onboarding/invite-code-input';
import { NetworkReveal } from '@/components/onboarding/network-reveal';
import { NightSky, Spacing } from '@/constants/theme';
import { useSession } from '@/lib/session-context';

const dotPop = (delay: number) => ZoomIn.delay(delay).springify().damping(9).stiffness(160);
const fadeUp = (delay: number) => FadeInDown.delay(delay).duration(500);

const BACKGROUND_PHOTO =
  'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=900&q=80';

export default function OnboardingScreen() {
  const { markJoined } = useSession();
  const [accepted, setAccepted] = useState(false);

  return (
    <View style={styles.root}>
      {accepted ? (
        <LinearGradient
          colors={[NightSky.backgroundElevated, NightSky.background]}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <>
          <Image
            source={{ uri: BACKGROUND_PHOTO }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'transparent', NightSky.backgroundElevated, NightSky.background]}
            locations={[0, 0.42, 0.68, 1]}
            style={StyleSheet.absoluteFill}
          />
        </>
      )}
      <SafeAreaView style={styles.safeArea}>
        {accepted ? (
          <NetworkReveal
            onContinue={() => {
              markJoined();
              router.replace('/');
            }}
          />
        ) : (
          <View style={styles.formSlot}>
            <View style={styles.brand}>
              <View style={styles.mark}>
                <Animated.View entering={dotPop(0)} style={[styles.markDot, styles.markDotTop]} />
                <Animated.View entering={dotPop(100)} style={[styles.markDot, styles.markDotLeft]} />
                <Animated.View entering={dotPop(200)} style={[styles.markDot, styles.markDotRight]} />
              </View>
              <Animated.Text entering={fadeUp(250)} style={styles.wordmark}>
                Vouch
              </Animated.Text>
              <Animated.Text entering={fadeUp(350)} style={styles.tagline}>
                An invite-only network for trusted stays.
              </Animated.Text>
            </View>
            <Animated.View entering={fadeUp(500)}>
              <InviteCodeInput onAccepted={() => setAccepted(true)} />
            </Animated.View>
          </View>
        )}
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
    justifyContent: 'flex-end',
  },
  formSlot: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    gap: Spacing.five,
  },
  brand: {
    alignItems: 'center',
    gap: 8,
  },
  mark: {
    width: 56,
    height: 48,
    marginBottom: 4,
  },
  markDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: NightSky.accentGlow,
    shadowColor: NightSky.accentGlow,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  markDotTop: {
    top: 0,
    left: 23,
    backgroundColor: NightSky.star,
    shadowColor: NightSky.star,
  },
  markDotLeft: {
    bottom: 0,
    left: 0,
  },
  markDotRight: {
    bottom: 0,
    right: 0,
  },
  wordmark: {
    color: NightSky.text,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tagline: {
    color: NightSky.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
});
