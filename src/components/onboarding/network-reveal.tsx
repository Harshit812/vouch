import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';

import { ConstellationCanvas } from '@/components/network/constellation-canvas';
import { NightSky } from '@/constants/theme';
import { CURRENT_USER_ID, INVITER_ID } from '@/data/current-user';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';

type NetworkRevealProps = {
  onContinue: () => void;
};

/** Zoomed-in "just you + your voucher" view, then the full network, before entering the app. */
export function NetworkReveal({ onContinue }: NetworkRevealProps) {
  const { width } = useWindowDimensions();
  const [stage, setStage] = useState<'intimate' | 'full'>('intimate');

  const visiblePeople =
    stage === 'intimate' ? people.filter((p) => p.id === CURRENT_USER_ID || p.id === INVITER_ID) : people;
  const visibleVouches =
    stage === 'intimate' ? vouches.filter((v) => v.from === INVITER_ID && v.to === CURRENT_USER_ID) : vouches;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {stage === 'intimate' ? "You're in." : "Here's the whole club."}
      </Text>
      <Text style={styles.subtitle}>
        {stage === 'intimate'
          ? 'Sam vouched for you — that makes you two degrees from everyone they trust.'
          : `${people.length - 1} members, all within two hops of you.`}
      </Text>
      <ConstellationCanvas
        people={visiblePeople}
        vouches={visibleVouches}
        focusId={CURRENT_USER_ID}
        selectedId={null}
        onSelectNode={() => {}}
        width={width}
        height={width}
      />
      <Pressable
        style={styles.button}
        onPress={() => (stage === 'intimate' ? setStage('full') : onContinue())}>
        <Text style={styles.buttonText}>{stage === 'intimate' ? 'Show me the network' : "Let's go"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 24,
    gap: 8,
  },
  title: {
    color: NightSky.text,
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: NightSky.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  button: {
    backgroundColor: NightSky.accent,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginBottom: 32,
  },
  buttonText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 16,
  },
});
