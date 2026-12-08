import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { NightSky } from '@/constants/theme';
import { CURRENT_USER_ID } from '@/data/current-user';
import type { Person } from '@/data/people';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';
import { findTrustPath } from '@/lib/trust-path';

type NodeDetailSheetProps = {
  person: Person;
};

export function NodeDetailSheet({ person }: NodeDetailSheetProps) {
  const path = findTrustPath(vouches, CURRENT_USER_ID, person.id);
  const pathNames = path?.map((id) => people.find((p) => p.id === id)?.name ?? id);
  const isSelf = person.id === CURRENT_USER_ID;

  return (
    <Pressable
      style={styles.container}
      disabled={isSelf}
      onPress={() => router.push({ pathname: '/host/[id]', params: { id: person.id } })}>
      <Image source={{ uri: person.avatarUrl }} style={styles.avatar} />
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{person.name}</Text>
          {person.isHost && <Text style={styles.hostBadge}>HOST</Text>}
        </View>
        <Text style={styles.bio}>{person.bio}</Text>
        {pathNames && pathNames.length > 1 && (
          <Text style={styles.path}>{pathNames.join('  →  ')}</Text>
        )}
      </View>
      {!isSelf && <Text style={styles.chevron}>›</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: NightSky.backgroundCard,
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    color: NightSky.text,
    fontSize: 16,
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
  bio: {
    color: NightSky.textSecondary,
    fontSize: 13,
  },
  path: {
    color: NightSky.accent,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  chevron: {
    color: NightSky.textSecondary,
    fontSize: 20,
  },
});
