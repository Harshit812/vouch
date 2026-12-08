import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';

import { NightSky, Spacing } from '@/constants/theme';
import { CURRENT_USER_ID, INVITES_REMAINING, MY_INVITE_CODE } from '@/data/current-user';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';

export default function InviteScreen() {
  const insets = useSafeAreaInsets();
  const vouchedByMe = vouches
    .filter((v) => v.from === CURRENT_USER_ID)
    .map((v) => people.find((p) => p.id === v.to))
    .filter((p): p is NonNullable<typeof p> => !!p);

  const share = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await Share.share({
        message: `I'm vouching for you on Vouch — an invite-only network for trusted stays. Use my code ${MY_INVITE_CODE} to join: https://vouch.app/join`,
      });
    } catch {
      // user dismissed the share sheet — nothing to do
    }
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[NightSky.background, NightSky.backgroundElevated]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.body}>
        <Text style={[styles.title, { marginTop: insets.top + 56 }]}>Invite someone</Text>
        <Text style={styles.subtitle}>
          Every member here was vouched for by someone they trust. Keep the chain going.
        </Text>

        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>Your invite code</Text>
          <Text style={styles.code}>{MY_INVITE_CODE}</Text>
          <View style={styles.codeDots}>
            <View style={[styles.dot, styles.dotTop]} />
            <View style={[styles.dot, styles.dotLeft]} />
            <View style={[styles.dot, styles.dotRight]} />
          </View>
        </View>

        <View style={styles.remainingRow}>
          <Text style={styles.remainingText}>
            {INVITES_REMAINING} invites left this year
          </Text>
        </View>

        <Pressable style={styles.shareButton} onPress={share}>
          <Text style={styles.shareButtonText}>Share invite code</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>People you&apos;ve vouched for</Text>
        {vouchedByMe.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Nobody yet — once someone joins with your code, they&apos;ll show up here.
            </Text>
          </View>
        ) : (
          <View style={styles.vouchedList}>
            {vouchedByMe.map((person) => (
              <Pressable
                key={person.id}
                style={styles.vouchedRow}
                onPress={() => router.push({ pathname: '/host/[id]', params: { id: person.id } })}>
                <Image source={{ uri: person.avatarUrl }} style={styles.vouchedAvatar} />
                <Text style={styles.vouchedName}>{person.name}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </SafeAreaView>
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
  body: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  title: {
    color: NightSky.text,
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: NightSky.textSecondary,
    fontSize: 14,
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
  codeCard: {
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 20,
    paddingVertical: 28,
    alignItems: 'center',
    gap: 6,
    overflow: 'hidden',
  },
  codeLabel: {
    color: NightSky.textSecondary,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  code: {
    color: NightSky.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 2,
  },
  codeDots: {
    position: 'absolute',
    width: 40,
    height: 30,
    top: 14,
    right: 18,
  },
  dot: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: NightSky.accentGlow,
  },
  dotTop: {
    top: 0,
    left: 16,
    backgroundColor: NightSky.star,
  },
  dotLeft: {
    bottom: 0,
    left: 0,
  },
  dotRight: {
    bottom: 0,
    right: 0,
  },
  remainingRow: {
    alignItems: 'center',
  },
  remainingText: {
    color: NightSky.accent,
    fontSize: 13,
    fontWeight: '600',
  },
  shareButton: {
    backgroundColor: NightSky.accent,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  shareButtonText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 16,
  },
  sectionTitle: {
    color: NightSky.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: Spacing.two,
  },
  emptyState: {
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 16,
    padding: 16,
  },
  emptyStateText: {
    color: NightSky.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  vouchedList: {
    gap: Spacing.two,
  },
  vouchedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: NightSky.backgroundCard,
    borderRadius: 14,
    padding: 10,
  },
  vouchedAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  vouchedName: {
    color: NightSky.text,
    fontSize: 14,
    fontWeight: '600',
  },
});
