import type { Vouch } from '@/data/vouches';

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

/** Shortest vouch path between two people, inclusive of both endpoints. Null if unreachable. */
export function findTrustPath(vouches: Vouch[], fromId: string, toId: string): string[] | null {
  if (fromId === toId) return [fromId];
  const adjacency = buildAdjacency(vouches);
  const previous = new Map<string, string>();
  const visited = new Set<string>([fromId]);
  const queue: string[] = [fromId];

  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const neighbor of adjacency.get(current) ?? []) {
      if (visited.has(neighbor)) continue;
      visited.add(neighbor);
      previous.set(neighbor, current);
      if (neighbor === toId) {
        const path = [toId];
        let node = toId;
        while (node !== fromId) {
          node = previous.get(node)!;
          path.unshift(node);
        }
        return path;
      }
      queue.push(neighbor);
    }
  }
  return null;
}

/** "Direct connection", "2nd-degree connection", "3rd-degree connection", etc. */
export function describeConnectionDegree(hops: number): string {
  if (hops <= 1) return 'Direct connection';
  const suffix =
    hops % 10 === 1 && hops % 100 !== 11
      ? 'st'
      : hops % 10 === 2 && hops % 100 !== 12
        ? 'nd'
        : hops % 10 === 3 && hops % 100 !== 13
          ? 'rd'
          : 'th';
  return `${hops}${suffix}-degree connection`;
}
