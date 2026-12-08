import { Canvas, Group } from '@shopify/react-native-skia';
import * as Haptics from 'expo-haptics';
import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  makeMutable,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { EdgeLine } from '@/components/network/edge-line';
import { NodeAvatar } from '@/components/network/node-avatar';
import { NodeSprite } from '@/components/network/node-sprite';
import { NightSky } from '@/constants/theme';
import type { Person } from '@/data/people';
import type { Vouch } from '@/data/vouches';
import { computeLayout } from '@/lib/graph-layout';
import { findTrustPath } from '@/lib/trust-path';
import React from 'react';

export type ConstellationCanvasProps = {
  people: Person[];
  vouches: Vouch[];
  focusId: string;
  selectedId: string | null;
  onSelectNode: (id: string) => void;
  width: number;
  height: number;
};

const NODE_RADIUS = 18;
const CENTER_NODE_RADIUS = 24;

export function ConstellationCanvas({
  people,
  vouches,
  focusId,
  selectedId,
  onSelectNode,
  width,
  height,
}: ConstellationCanvasProps) {
  const layout = useMemo(
    () => computeLayout(people, vouches, focusId, width, height),
    [people, vouches, focusId, width, height]
  );

  const positionById = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    for (const node of layout.nodes) map.set(node.id, { x: node.x, y: node.y });
    return map;
  }, [layout]);

  const highlightedIds = useMemo(() => {
    if (!selectedId) return null;
    const path = findTrustPath(vouches, focusId, selectedId);
    return path ? new Set(path) : new Set([selectedId]);
  }, [selectedId, vouches, focusId]);

  // One mutable scale/opacity pair per node, staggered in on mount — not a live physics loop.
  const animations = useMemo(() => {
    const map = new Map<string, { scale: ReturnType<typeof makeMutable<number>>; opacity: ReturnType<typeof makeMutable<number>> }>();
    layout.nodes.forEach((node, index) => {
      const scale = makeMutable(0);
      const opacity = makeMutable(0);
      scale.value = withDelay(index * 35, withSpring(1, { damping: 10, stiffness: 120 }));
      opacity.value = withDelay(index * 35, withSpring(1, { damping: 14 }));
      map.set(node.id, { scale, opacity });
    });
    return map;
  }, [layout]);

  const edgeOpacity = useMemo(() => {
    const opacity = makeMutable(0);
    opacity.value = withDelay(layout.nodes.length * 15, withSpring(1, { damping: 16 }));
    return opacity;
  }, [layout]);

  const canvasCenterX = width / 2;
  const canvasCenterY = height / 2;
  const camScale = useSharedValue(1);
  const camFocalX = useSharedValue(canvasCenterX);
  const camFocalY = useSharedValue(canvasCenterY);

  useEffect(() => {
    if (!selectedId) {
      camScale.value = withTiming(1, { duration: 450 });
      camFocalX.value = withTiming(canvasCenterX, { duration: 450 });
      camFocalY.value = withTiming(canvasCenterY, { duration: 450 });
      return;
    }

    const ids = highlightedIds ?? new Set([selectedId]);
    const positions = Array.from(ids)
      .map((id) => positionById.get(id))
      .filter((p): p is { x: number; y: number } => !!p);
    if (positions.length === 0) return;

    const minX = Math.min(...positions.map((p) => p.x));
    const maxX = Math.max(...positions.map((p) => p.x));
    const minY = Math.min(...positions.map((p) => p.y));
    const maxY = Math.max(...positions.map((p) => p.y));
    const PADDING = 70;
    const bboxW = Math.max(maxX - minX + PADDING * 2, 1);
    const bboxH = Math.max(maxY - minY + PADDING * 2, 1);
    const targetScale = Math.min(Math.max(Math.min(width / bboxW, height / bboxH), 1), 2.2);

    camScale.value = withTiming(targetScale, { duration: 500 });
    camFocalX.value = withTiming((minX + maxX) / 2, { duration: 500 });
    camFocalY.value = withTiming((minY + maxY) / 2, { duration: 500 });
  }, [
    selectedId,
    highlightedIds,
    positionById,
    width,
    height,
    canvasCenterX,
    canvasCenterY,
    camScale,
    camFocalX,
    camFocalY,
  ]);

  const camTransform = useDerivedValue(() => [
    { translateX: canvasCenterX },
    { translateY: canvasCenterY },
    { scale: camScale.value },
    { translateX: -camFocalX.value },
    { translateY: -camFocalY.value },
  ]);

  return (
    <View style={{ width, height }}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group transform={camTransform}>
          {vouches.map(({ from, to }) => {
            const a = positionById.get(from);
            const b = positionById.get(to);
            if (!a || !b) return null;
            const onPath = highlightedIds
              ? highlightedIds.has(from) && highlightedIds.has(to)
              : false;
            const state = highlightedIds ? (onPath ? 'active' : 'dimmed') : 'default';
            return (
              <EdgeLine key={`${from}-${to}`} from={a} to={b} progress={edgeOpacity} state={state} />
            );
          })}
          {layout.nodes.map((node) => {
            const person = people.find((p) => p.id === node.id);
            const anim = animations.get(node.id);
            if (!person || !anim) return null;
            const focused = node.id === selectedId || node.id === focusId;
            return (
              <NodeSprite
                key={node.id}
                person={person}
                cx={node.x}
                cy={node.y}
                baseRadius={node.hop === 0 ? CENTER_NODE_RADIUS : NODE_RADIUS}
                scale={anim.scale}
                opacity={anim.opacity}
                focused={focused}
                isSelf={node.id === focusId}
              />
            );
          })}
        </Group>
      </Canvas>
      {layout.nodes.map((node) => {
        const person = people.find((p) => p.id === node.id);
        const anim = animations.get(node.id);
        if (!person || !anim) return null;
        const isSelf = node.id === focusId;
        const borderColor = isSelf
          ? NightSky.star
          : person.isHost
            ? NightSky.accentGlow
            : NightSky.accent;
        return (
          <NodeAvatar
            key={`avatar-${node.id}`}
            person={person}
            cx={node.x}
            cy={node.y}
            radius={node.hop === 0 ? CENTER_NODE_RADIUS : NODE_RADIUS}
            scale={anim.scale}
            opacity={anim.opacity}
            borderColor={borderColor}
            canvasCenterX={canvasCenterX}
            canvasCenterY={canvasCenterY}
            camScale={camScale}
            camFocalX={camFocalX}
            camFocalY={camFocalY}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onSelectNode(node.id);
            }}
          />
        );
      })}
    </View>
  );
}
