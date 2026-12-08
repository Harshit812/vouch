import { WithSkiaWeb } from '@shopify/react-native-skia/lib/module/web';
import type { ComponentType } from 'react';

import type { ConstellationCanvasProps } from './constellation-canvas';

const getComponent = (): Promise<{ default: ComponentType<ConstellationCanvasProps> }> =>
  import('./constellation-canvas').then((mod) => ({ default: mod.ConstellationCanvas }));

/**
 * Web needs CanvasKit (Skia's WASM runtime) fetched before the canvas can render.
 * WithSkiaWeb lazy-loads it, then mounts the real native implementation.
 */
export function ConstellationCanvas(props: ConstellationCanvasProps) {
  return <WithSkiaWeb getComponent={getComponent} componentProps={props} />;
}
