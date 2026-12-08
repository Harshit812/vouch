import type { Vouch } from '@/data/vouches';

export function findIncomingVouch(vouches: Vouch[], personId: string): Vouch | undefined {
  return vouches.find((v) => v.to === personId);
}

export function formatMemberSince(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

/** Deterministic jitter in [0, 1) derived from a string id, so stats are stable across renders. */
function seededFraction(id: string, salt: number): number {
  let hash = salt;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 2147483647;
  }
  return (hash % 1000) / 1000;
}

const RESPONSE_TIMES = ['within an hour', 'within a few hours', 'within a day'];

export function computeHostResponseStats(personId: string): { rate: number; time: string } {
  const rate = 90 + Math.round(seededFraction(personId, 11) * 10);
  const timeIndex = Math.floor(seededFraction(personId, 23) * RESPONSE_TIMES.length);
  return { rate, time: RESPONSE_TIMES[Math.min(timeIndex, RESPONSE_TIMES.length - 1)] };
}
