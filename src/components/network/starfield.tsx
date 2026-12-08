import { useMemo } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import React from 'react';

import { NightSky } from '@/constants/theme';

function hash(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

type StarfieldProps = {
  count?: number;
};

/** Static, deterministic starfield — fills the dead space of night-sky screens without competing with the graph. */
export function Starfield({ count = 70 }: StarfieldProps) {
  const { width, height } = useWindowDimensions();

  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: hash(i * 2.13 + 1) * width,
        top: hash(i * 3.71 + 2) * height,
        size: 1 + hash(i * 5.31 + 3) * 1.6,
        opacity: 0.08 + hash(i * 7.91 + 4) * 0.3,
      })),
    [count, width, height]
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {stars.map((star, index) => (
        <View
          key={index}
          style={{
            position: 'absolute',
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            borderRadius: star.size,
            backgroundColor: NightSky.star,
            opacity: star.opacity,
          }}
        />
      ))}
    </View>
  );
}
