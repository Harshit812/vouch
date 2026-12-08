export type Person = {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  isHost: boolean;
  neighborhood?: string;
  instagram: string;
};

export const people: Person[] = [
  {
    id: 'you',
    name: 'You',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    bio: 'New to the club — vouched in by Sam.',
    isHost: false,
    instagram: 'you',
  },
  {
    id: 'sam',
    name: 'Sam Okafor',
    avatarUrl: 'https://i.pravatar.cc/150?img=13',
    bio: 'Hosts a sunny flat in Dalston. Vouched you in.',
    isHost: true,
    neighborhood: 'Dalston',
    instagram: 'sam.okafor',
  },
  {
    id: 'alex',
    name: 'Alex Chen',
    avatarUrl: 'https://i.pravatar.cc/150?img=14',
    bio: 'Garden studio in Islington. Travels most of the year.',
    isHost: true,
    neighborhood: 'Islington',
    instagram: 'alexchen.travels',
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    avatarUrl: 'https://i.pravatar.cc/150?img=15',
    bio: 'Connector of the Hackney crowd.',
    isHost: false,
    neighborhood: 'Hackney',
    instagram: 'priya.nair',
  },
  {
    id: 'jordan',
    name: 'Jordan Lee',
    avatarUrl: 'https://i.pravatar.cc/150?img=16',
    bio: 'Loft above a bakery in Shoreditch.',
    isHost: true,
    neighborhood: 'Shoreditch',
    instagram: 'jordanlee.ldn',
  },
  {
    id: 'maya',
    name: 'Maya Torres',
    avatarUrl: 'https://i.pravatar.cc/150?img=17',
    bio: 'Always vouching for someone new.',
    isHost: false,
    neighborhood: 'Highbury',
    instagram: 'maya.torres',
  },
  {
    id: 'theo',
    name: 'Theo Bennett',
    avatarUrl: 'https://i.pravatar.cc/150?img=18',
    bio: 'Canal-side one-bed in Hackney Wick.',
    isHost: true,
    neighborhood: 'Hackney Wick',
    instagram: 'theo.bennett',
  },
  {
    id: 'nina',
    name: 'Nina Kowalski',
    avatarUrl: 'https://i.pravatar.cc/150?img=19',
    bio: 'Three subletting trips so far, zero bad ones.',
    isHost: false,
    neighborhood: 'Angel',
    instagram: 'nina.kowalski',
  },
  {
    id: 'ollie',
    name: 'Ollie Fitzgerald',
    avatarUrl: 'https://i.pravatar.cc/150?img=20',
    bio: 'Artist flat in De Beauvoir, usually touring.',
    isHost: true,
    neighborhood: 'De Beauvoir',
    instagram: 'ollie.paints',
  },
  {
    id: 'freya',
    name: 'Freya Larsson',
    avatarUrl: 'https://i.pravatar.cc/150?img=21',
    bio: 'Knows everyone in the Haggerston crowd.',
    isHost: false,
    neighborhood: 'Haggerston',
    instagram: 'freya.larsson',
  },
  {
    id: 'kai',
    name: 'Kai Matsuda',
    avatarUrl: 'https://i.pravatar.cc/150?img=22',
    bio: 'Minimalist room in Highbury, quiet building.',
    isHost: true,
    neighborhood: 'Highbury',
    instagram: 'kai.matsuda',
  },
  {
    id: 'rosa',
    name: 'Rosa Delgado',
    avatarUrl: 'https://i.pravatar.cc/150?img=23',
    bio: 'Vouched three people into the club this year.',
    isHost: false,
    neighborhood: 'Dalston',
    instagram: 'rosa.delgado',
  },
];
