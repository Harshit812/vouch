import { BlurMask, Circle, Group, vec } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import React from 'react';

import { NightSky } from '@/constants/theme';
import type { Person } from '@/data/people';

type NodeSpriteProps = {
  person: Person;
  cx: number;
  cy: number;
  baseRadius: number;
  scale: SharedValue<number>;
  opacity: SharedValue<number>;
  focused: boolean;
  isSelf?: boolean;
};

export function NodeSprite({
  person,
  cx,
  cy,
  baseRadius,
  scale,
  opacity,
  focused,
  isSelf,
}: NodeSpriteProps) {
  const color = isSelf ? NightSky.star : person.isHost ? NightSky.accentGlow : NightSky.accent;
  const transform = useDerivedValue(() => [{ scale: scale.value }]);

  return (
    <Group opacity={opacity} transform={transform} origin={vec(cx, cy)}>
      <Circle cx={cx} cy={cy} r={baseRadius * 0.9} color={color} opacity={0.6}>
        <BlurMask blur={focused ? 16 : 10} style="solid" />
      </Circle>
    </Group>
  );
}
