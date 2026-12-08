import type { Person } from '@/data/people';
import type { Vouch } from '@/data/vouches';

export type GraphNode = {
  id: string;
  x: number;
  y: number;
  hop: number;
};

export type GraphLayout = {
  nodes: GraphNode[];
  width: number;
  height: number;
};

function buildAdjacency(vouches: Vouch[]): Map<string, string[]> {
  const adjacency = new Map<string, string[]>();
  const addEdge = (a: string, b: string) => {
    if (!adjacency.has(a)) adjacency.set(a, []);
    adjacency.get(a)!.push(b);
  };
  for (const { from, to } of vouches) {
    addEdge(from, to);
    addEdge(to, from);
  }
  return adjacency;
}

function hopDistancesFrom(focusId: string, adjacency: Map<string, string[]>): Map<string, number> {
  const distances = new Map<string, number>([[focusId, 0]]);
  const queue: string[] = [focusId];
  while (queue.length > 0) {
    const current = queue.shift()!;
    const currentHop = distances.get(current)!;
    for (const neighbor of adjacency.get(current) ?? []) {
      if (!distances.has(neighbor)) {
        distances.set(neighbor, currentHop + 1);
        queue.push(neighbor);
      }
    }
  }
  return distances;
}

/** Deterministic jitter in [0, 1) derived from a string id, so layout is stable across renders. */
function seededFraction(id: string, salt: number): number {
  let hash = salt;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 2147483647;
  }
  return (hash % 1000) / 1000;
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/**
 * One-time deterministic layout: concentric rings by vouch-hop distance from `focusId`,
 * nodes evenly spaced per ring via the golden angle plus small per-node jitter.
 * Intentionally not a live physics simulation — see plan risk notes on demo-scale perf.
 */
export function computeLayout(
  people: Person[],
  vouches: Vouch[],
  focusId: string,
  width: number,
  height: number
): GraphLayout {
  const adjacency = buildAdjacency(vouches);
  const distances = hopDistancesFrom(focusId, adjacency);
  const centerX = width / 2;
  const centerY = height / 2;
  const maxRadius = Math.min(width, height) / 2 - 24;
  const maxHop = Math.max(1, ...Array.from(distances.values()));

  const byHop = new Map<number, Person[]>();
  for (const person of people) {
    const hop = distances.get(person.id) ?? maxHop + 1;
    if (!byHop.has(hop)) byHop.set(hop, []);
    byHop.get(hop)!.push(person);
  }

  const nodes: GraphNode[] = [];
  for (const [hop, group] of byHop) {
    if (hop === 0) {
      nodes.push({ id: group[0].id, x: centerX, y: centerY, hop });
      continue;
    }
    const radius = (hop / maxHop) * maxRadius;
    group.forEach((person, index) => {
      const baseAngle = index * GOLDEN_ANGLE;
      const jitterAngle = (seededFraction(person.id, hop) - 0.5) * 0.3;
      const angle = baseAngle + jitterAngle;
      nodes.push({
        id: person.id,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
        hop,
      });
    });
  }

  return { nodes, width, height };
}
