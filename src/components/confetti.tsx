import { useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import React from 'react';

import { NightSky } from '@/constants/theme';

const COLORS = [NightSky.accent, NightSky.accentGlow, NightSky.success, NightSky.star];
const PIECE_COUNT = 36;

function hash(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

type ConfettiPieceProps = {
  originX: number;
  originY: number;
  angle: number;
  distance: number;
  color: string;
  size: number;
  delay: number;
};

function ConfettiPiece({ originX, originY, angle, distance, color, size, delay }: ConfettiPieceProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) })
    );
  }, [delay, progress]);

  const style = useMemo(() => {
    const targetX = originX + Math.cos(angle) * distance;
    const targetY = originY + Math.sin(angle) * distance + 160;
    return { targetX, targetY };
  }, [angle, distance, originX, originY]);

  const animatedStyle = useAnimatedConfettiStyle(progress, originX, originY, style);

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size * 0.4,
          backgroundColor: color,
          borderRadius: 2,
        },
        animatedStyle,
      ]}
    />
  );
}

function useAnimatedConfettiStyle(
  progress: SharedValue<number>,
  originX: number,
  originY: number,
  target: { targetX: number; targetY: number }
) {
  return useAnimatedStyle(() => {
    const x = originX + (target.targetX - originX) * progress.value;
    const y = originY + (target.targetY - originY) * progress.value;
    const rotate = `${progress.value * 540}deg`;
    const opacity = 1 - Math.max(progress.value - 0.6, 0) / 0.4;
    return {
      opacity,
      transform: [{ translateX: x }, { translateY: y }, { rotate }],
    };
  });
}

type ConfettiBurstProps = {
  onDone?: () => void;
};

/** One-shot confetti burst from the center of the screen — auto-invokes onDone after it fades out. */
export function ConfettiBurst({ onDone }: ConfettiBurstProps) {
  const { width, height } = useWindowDimensions();
  const originX = width / 2;
  const originY = height / 2;

  const pieces = useMemo(
    () =>
      Array.from({ length: PIECE_COUNT }, (_, i) => ({
        angle: hash(i * 3.1 + 1) * Math.PI * 2,
        distance: 80 + hash(i * 5.7 + 2) * 160,
        color: COLORS[i % COLORS.length],
        size: 6 + hash(i * 7.3 + 3) * 6,
        delay: hash(i * 2.9 + 4) * 120,
      })),
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => onDone?.(), 1100);
    return () => clearTimeout(timeout);
  }, [onDone]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((piece, index) => (
        <ConfettiPiece key={index} originX={originX} originY={originY} {...piece} />
      ))}
    </View>
  );
}

type RainPieceProps = {
  x: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  spin: number;
  height: number;
};

function RainPiece({ x, color, size, delay, duration, spin, height }: RainPieceProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1, false)
    );
  }, [delay, duration, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const y = -40 + progress.value * (height + 80);
    const rotate = `${progress.value * 360 * spin}deg`;
    const opacity = progress.value > 0.92 ? (1 - progress.value) / 0.08 : 1;
    return {
      opacity,
      transform: [{ translateX: x }, { translateY: y }, { rotate }],
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size * 0.4,
          backgroundColor: color,
          borderRadius: 2,
        },
        animatedStyle,
      ]}
    />
  );
}

const RAIN_PIECE_COUNT = 28;

/** Continuous falling confetti rain — keeps looping for as long as it stays mounted. */
export function ConfettiRain() {
  const { width, height } = useWindowDimensions();

  const pieces = useMemo(
    () =>
      Array.from({ length: RAIN_PIECE_COUNT }, (_, i) => ({
        x: hash(i * 4.1 + 1) * width,
        color: COLORS[i % COLORS.length],
        size: 6 + hash(i * 6.3 + 2) * 6,
        delay: hash(i * 3.7 + 3) * 2200,
        duration: 2600 + hash(i * 5.9 + 4) * 1600,
        spin: hash(i * 7.1 + 5) > 0.5 ? 1 : -1,
      })),
    [width]
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((piece, index) => (
        <RainPiece key={index} height={height} {...piece} />
      ))}
    </View>
  );
}
