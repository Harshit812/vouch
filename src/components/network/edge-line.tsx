import { Line, vec } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

import { NightSky } from '@/constants/theme';
import React from 'react';

export type EdgeState = 'default' | 'active' | 'dimmed';

type EdgeLineProps = {
  from: { x: number; y: number };
  to: { x: number; y: number };
  progress: SharedValue<number>;
  state: EdgeState;
};

const COLOR: Record<EdgeState, string> = {
  default: NightSky.edge,
  active: NightSky.edgeActive,
  dimmed: NightSky.edgeDim,
};

const OPACITY_FACTOR: Record<EdgeState, number> = {
  default: 1,
  active: 1,
  dimmed: 0.35,
};

export function EdgeLine({ from, to, progress, state }: EdgeLineProps) {
  const opacity = useDerivedValue(() => progress.value * OPACITY_FACTOR[state]);

  return (
    <Line
      p1={vec(from.x, from.y)}
      p2={vec(to.x, to.y)}
      color={COLOR[state]}
      style="stroke"
      strokeWidth={state === 'active' ? 2 : 1}
      opacity={opacity}
    />
  );
}
