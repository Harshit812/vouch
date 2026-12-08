import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';

import { ConstellationCanvas } from '@/components/network/constellation-canvas';
import { NodeDetailSheet } from '@/components/network/node-detail-sheet';
import { NightSky, Spacing } from '@/constants/theme';
import { CURRENT_USER_ID } from '@/data/current-user';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';

export default function NetworkScreen() {
  const insets = useSafeAreaInsets();
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedPerson = selectedId ? people.find((p) => p.id === selectedId) ?? null : null;

  const onCanvasAreaLayout = ({ nativeEvent }: LayoutChangeEvent) => {
    const { width, height } = nativeEvent.layout;
    setCanvasSize({ width, height });
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[NightSky.background, NightSky.backgroundElevated]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <View style={[styles.header, { paddingTop: insets.top + Spacing.two }]}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Your network</Text>
            <Pressable style={styles.inviteButton} onPress={() => router.push('/invite')}>
              <Text style={styles.inviteButtonText}>Invite</Text>
            </Pressable>
          </View>
          <Text style={styles.subtitle}>
            Everyone here is two degrees from you. Tap a node to see how.
          </Text>
        </View>
        <View style={styles.canvasArea} onLayout={onCanvasAreaLayout}>
          {canvasSize.width > 0 && (
            <ConstellationCanvas
              people={people}
              vouches={vouches}
              focusId={CURRENT_USER_ID}
              selectedId={selectedId}
              onSelectNode={(id) => setSelectedId((current) => (current === id ? null : id))}
              width={canvasSize.width}
              height={canvasSize.height}
            />
          )}
        </View>
        <View style={styles.sheetSlot}>
          {selectedPerson ? (
            <NodeDetailSheet person={selectedPerson} />
          ) : (
            <Text style={styles.sheetHint}>Tap anyone in the network to see your trust path.</Text>
          )}
        </View>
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
  header: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.one,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: NightSky.text,
    fontSize: 28,
    fontWeight: '700',
  },
  inviteButton: {
    backgroundColor: NightSky.accent,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  inviteButtonText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 14,
  },
  subtitle: {
    color: NightSky.textSecondary,
    fontSize: 14,
  },
  canvasArea: {
    flex: 1,
  },
  sheetSlot: {
    paddingHorizontal: Spacing.four,
    marginTop: Spacing.two,
    marginBottom: Spacing.four,
  },
  sheetHint: {
    color: NightSky.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 16,
  },
});
