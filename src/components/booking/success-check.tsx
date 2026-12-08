import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { NightSky } from '@/constants/theme';

export function SuccessCheck() {
  const scale = useSharedValue(0.4);
  const opacity = useSharedValue(0);
  const glow = useSharedValue(0.6);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 200 });
    scale.value = withDelay(80, withSpring(1, { damping: 9, stiffness: 160 }));
    glow.value = withDelay(80, withSpring(1, { damping: 10 }));
  }, [glow, opacity, scale]);

  const badgeStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value * 0.4,
    transform: [{ scale: 0.8 + glow.value * 0.3 }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.glow, glowStyle]} />
      <Animated.View style={[styles.badge, badgeStyle]}>
        <Text style={styles.check}>✓</Text>
      </Animated.View>
    </View>
  );
}

const SIZE = 96;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: SIZE + 40,
    height: SIZE + 40,
  },
  glow: {
    position: 'absolute',
    width: SIZE + 40,
    height: SIZE + 40,
    borderRadius: (SIZE + 40) / 2,
    backgroundColor: NightSky.success,
  },
  badge: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: 'rgba(124, 224, 184, 0.16)',
    borderWidth: 2,
    borderColor: NightSky.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    color: NightSky.success,
    fontSize: 44,
    fontWeight: '700',
  },
});
