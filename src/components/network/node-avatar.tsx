import React from 'react';
import { Image } from 'expo-image';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

import type { Person } from '@/data/people';

const BORDER_WIDTH = 2;

type NodeAvatarProps = {
  person: Person;
  cx: number;
  cy: number;
  radius: number;
  scale: SharedValue<number>;
  opacity: SharedValue<number>;
  borderColor: string;
  onPress: () => void;
  canvasCenterX: number;
  canvasCenterY: number;
  camScale: SharedValue<number>;
  camFocalX: SharedValue<number>;
  camFocalY: SharedValue<number>;
};

export function NodeAvatar({
  person,
  cx,
  cy,
  radius,
  scale,
  opacity,
  borderColor,
  onPress,
  canvasCenterX,
  canvasCenterY,
  camScale,
  camFocalX,
  camFocalY,
}: NodeAvatarProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const s = camScale.value;
    const screenCx = canvasCenterX + (cx - camFocalX.value) * s;
    const screenCy = canvasCenterY + (cy - camFocalY.value) * s;
    const outerSize = (radius * 2 + BORDER_WIDTH * 2) * s;
    return {
      left: screenCx - outerSize / 2,
      top: screenCy - outerSize / 2,
      width: outerSize,
      height: outerSize,
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Animated.View style={[styles.wrapper, animatedStyle, { borderColor }]}>
      <Pressable onPress={onPress} hitSlop={10} style={styles.pressable}>
        <Image source={{ uri: person.avatarUrl }} style={styles.image} contentFit="cover" />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    borderWidth: BORDER_WIDTH,
    borderRadius: 999,
    overflow: 'hidden',
  },
  pressable: {
    flex: 1,
  },
  image: {
    flex: 1,
    borderRadius: 999,
  },
});
