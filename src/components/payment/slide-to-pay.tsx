import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import React from 'react';

import { NightSky } from '@/constants/theme';

const THUMB_SIZE = 48;
const TRACK_PADDING = 4;

type SlideToPayProps = {
  total: number;
  processing: boolean;
  onComplete: () => void;
};

export function SlideToPay({ total, processing, onComplete }: SlideToPayProps) {
  const [trackWidth, setTrackWidth] = useState(0);
  const translateX = useSharedValue(0);
  const maxDrag = Math.max(trackWidth - THUMB_SIZE - TRACK_PADDING * 2, 1);

  const gesture = Gesture.Pan()
    .enabled(!processing)
    .onUpdate((event) => {
      translateX.value = Math.min(Math.max(event.translationX, 0), maxDrag);
    })
    .onEnd(() => {
      if (translateX.value > maxDrag * 0.65) {
        translateX.value = withTiming(maxDrag, { duration: 150 });
        runOnJS(onComplete)();
      } else {
        translateX.value = withSpring(0, { damping: 16 });
      }
    });

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: 1 - translateX.value / maxDrag,
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: translateX.value + THUMB_SIZE,
  }));

  return (
    <View
      style={[styles.track, processing && styles.trackDisabled]}
      onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}>
      <Animated.View style={[styles.fill, fillStyle]} />
      <Animated.View style={[styles.labelRow, labelStyle]} pointerEvents="none">
        <Text style={styles.ctaText} numberOfLines={1}>
          {processing ? 'Processing…' : `Slide to pay · £${total}`}
        </Text>
      </Animated.View>
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.thumb, thumbStyle]}>
          {processing ? (
            <ActivityIndicator color={NightSky.accent} size="small" />
          ) : (
            <Text style={styles.thumbArrow}>›</Text>
          )}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: THUMB_SIZE + TRACK_PADDING * 2,
    borderRadius: (THUMB_SIZE + TRACK_PADDING * 2) / 2,
    backgroundColor: NightSky.accentDim,
    padding: TRACK_PADDING,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  trackDisabled: {
    opacity: 0.85,
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: NightSky.accent,
    borderRadius: (THUMB_SIZE + TRACK_PADDING * 2) / 2,
  },
  labelRow: {
    position: 'absolute',
    left: THUMB_SIZE + TRACK_PADDING + 12,
    right: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 15,
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: NightSky.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbArrow: {
    color: NightSky.accent,
    fontSize: 24,
    fontWeight: '700',
  },
});
