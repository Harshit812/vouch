export type Vouch = {
  from: string;
  to: string;
  since: string;
};

/** `from` vouched `to` into the club. Treated as an undirected trust edge for graph/path purposes. */
export const vouches: Vouch[] = [
  { from: 'sam', to: 'you', since: '2026-11-02' },
  { from: 'alex', to: 'sam', since: '2024-03-14' },
  { from: 'priya', to: 'sam', since: '2024-05-20' },
  { from: 'jordan', to: 'alex', since: '2023-09-01' },
  { from: 'maya', to: 'alex', since: '2024-01-11' },
  { from: 'theo', to: 'priya', since: '2023-12-19' },
  { from: 'nina', to: 'priya', since: '2024-07-02' },
  { from: 'ollie', to: 'jordan', since: '2023-06-15' },
  { from: 'freya', to: 'jordan', since: '2024-02-28' },
  { from: 'kai', to: 'maya', since: '2023-11-09' },
  { from: 'rosa', to: 'maya', since: '2024-04-17' },
  { from: 'alex', to: 'theo', since: '2024-08-05' },
  { from: 'sam', to: 'nina', since: '2024-06-30' },
  { from: 'priya', to: 'ollie', since: '2024-09-12' },
  { from: 'maya', to: 'freya', since: '2024-03-25' },
  { from: 'jordan', to: 'kai', since: '2023-10-22' },
];
