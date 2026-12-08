import { StyleSheet, Text, View } from 'react-native';

import { NightSky } from '@/constants/theme';
import { CURRENT_USER_ID } from '@/data/current-user';
import { people } from '@/data/people';
import { vouches } from '@/data/vouches';
import { findTrustPath } from '@/lib/trust-path';
import React from 'react';

type TrustPathChipProps = {
  hostId: string;
  size?: 'small' | 'large';
};

export function TrustPathChip({ hostId, size = 'small' }: TrustPathChipProps) {
  const path = findTrustPath(vouches, CURRENT_USER_ID, hostId);
  if (!path) return null;

  const fullNames = path.map((id) => people.find((p) => p.id === id)?.name ?? id);
  const names =
    size === 'small' && fullNames.length > 2
      ? [fullNames[0], fullNames[fullNames.length - 1]]
      : fullNames;
  const collapsed = names.length < fullNames.length;

  return (
    <View style={[styles.container, size === 'large' && styles.containerLarge]}>
      {names.map((name, index) => (
        <View key={`${name}-${index}`} style={styles.segment}>
          <Text style={[styles.name, size === 'large' && styles.nameLarge]}>{name}</Text>
          {index === 0 && collapsed && <Text style={styles.arrow}>⇢</Text>}
          {index < names.length - 1 && !(index === 0 && collapsed) && (
            <Text style={[styles.arrow, size === 'large' && styles.arrowLarge]}>→</Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 4,
  },
  containerLarge: {
    gap: 6,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    color: NightSky.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  nameLarge: {
    fontSize: 15,
    fontWeight: '700',
  },
  arrow: {
    color: NightSky.textSecondary,
    fontSize: 12,
  },
  arrowLarge: {
    fontSize: 15,
  },
});
