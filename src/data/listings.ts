export type Review = {
  author: string;
  quote: string;
};

export type Listing = {
  id: string;
  hostId: string;
  title: string;
  neighborhood: string;
  description: string;
  images: string[];
  pricePerNight: number;
  availableFrom: string;
  availableTo: string;
  likes: number;
  popular?: boolean;
  reviews: Review[];
};

export const listings: Listing[] = [
  {
    id: 'dalston-flat',
    hostId: 'sam',
    title: 'Light-filled flat in Dalston',
    neighborhood: 'Dalston',
    description:
      "A plant-filled one-bed above Sam's favourite coffee shop, five minutes from Dalston Junction. Big south-facing windows keep it bright all day, and the sofa folds out if you're travelling with someone.",
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=75',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=900&q=75',
    ],
    pricePerNight: 42,
    availableFrom: '2026-12-10',
    availableTo: '2027-01-05',
    likes: 24,
    popular: true,
    reviews: [{ author: 'Priya', quote: 'Brighter than my own flat, honestly. Would stay again.' }],
  },
  {
    id: 'islington-studio',
    hostId: 'alex',
    title: 'Garden studio in Islington',
    neighborhood: 'Islington',
    description:
      'A self-contained studio with its own entrance round the back of the garden. Open-plan kitchen and living space, fast wifi for working from the table by the window, and a quiet residential street outside.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=75',
      'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=900&q=75',
    ],
    pricePerNight: 55,
    availableFrom: '2026-12-15',
    availableTo: '2027-02-01',
    likes: 11,
    reviews: [{ author: 'Nina', quote: 'Quiet, clean, and the kitchen had everything I needed.' }],
  },
  {
    id: 'shoreditch-loft',
    hostId: 'jordan',
    title: "Loft above a bakery in Shoreditch",
    neighborhood: 'Shoreditch',
    description:
      "Exposed brick, a proper kitchen for once, and the smell of fresh bread drifting up most mornings from downstairs. Jordan's been here six years and knows every good coffee spot within walking distance.",
    images: [
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=900&q=75',
      'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=900&q=75',
    ],
    pricePerNight: 60,
    availableFrom: '2026-12-20',
    availableTo: '2027-01-15',
    likes: 31,
    popular: true,
    reviews: [{ author: 'Maya', quote: 'Woke up to the smell of fresh bread every day. 10/10.' }],
  },
  {
    id: 'hackney-wick-canal',
    hostId: 'theo',
    title: 'Canal-side one-bed in Hackney Wick',
    neighborhood: 'Hackney Wick',
    description:
      'Right on the towpath, a short walk from the Olympic Park and the studios that give this part of Hackney its name. Modern kitchen, blackout blinds in the bedroom, and a spot on the canal bench that\'s perfect with coffee.',
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=75',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900&q=75',
    ],
    pricePerNight: 48,
    availableFrom: '2026-12-08',
    availableTo: '2027-01-20',
    likes: 9,
    reviews: [{ author: 'Freya', quote: 'That canal bench in the morning is worth the trip alone.' }],
  },
  {
    id: 'de-beauvoir-artist',
    hostId: 'ollie',
    title: "Artist's flat in De Beauvoir",
    neighborhood: 'De Beauvoir',
    description:
      "Ollie's place when he's not touring — original artwork on every wall, a proper reading corner, and a comfortable bed that's the whole point of the trip. Quiet, leafy streets, close to Regent's Canal.",
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=900&q=75',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=75',
    ],
    pricePerNight: 50,
    availableFrom: '2026-12-22',
    availableTo: '2027-02-10',
    likes: 17,
    reviews: [{ author: 'Rosa', quote: "Felt like staying in a tiny gallery. Ollie's taste is incredible." }],
  },
  {
    id: 'highbury-minimal',
    hostId: 'kai',
    title: 'Minimalist room in Highbury',
    neighborhood: 'Highbury',
    description:
      'A calm, uncluttered room in a quiet residential building near Highbury Fields. Herringbone floors, a comfortable double bed, and a shared kitchen that\'s rarely busy. Good for a few nights of actually resting.',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=75',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=900&q=75',
    ],
    pricePerNight: 35,
    availableFrom: '2026-12-12',
    availableTo: '2027-01-10',
    likes: 6,
    reviews: [{ author: 'Theo', quote: 'Exactly what it says — calm, simple, and spotless.' }],
  },
];
