export type BookingStatus = 'completed' | 'upcoming';

export type Booking = {
  id: string;
  listingId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  total: number;
  cardBrand: string;
  cardLast4: string;
  status: BookingStatus;
};

export const bookings: Booking[] = [
  {
    id: 'booking-1',
    listingId: 'dalston-flat',
    checkIn: '2026-09-12',
    checkOut: '2026-09-15',
    nights: 3,
    total: 126,
    cardBrand: 'Visa',
    cardLast4: '4242',
    status: 'completed',
  },
  {
    id: 'booking-2',
    listingId: 'shoreditch-loft',
    checkIn: '2026-07-02',
    checkOut: '2026-07-06',
    nights: 4,
    total: 240,
    cardBrand: 'Mastercard',
    cardLast4: '8821',
    status: 'completed',
  },
  {
    id: 'booking-3',
    listingId: 'highbury-minimal',
    checkIn: '2026-04-20',
    checkOut: '2026-04-22',
    nights: 2,
    total: 70,
    cardBrand: 'Visa',
    cardLast4: '4242',
    status: 'completed',
  },
  {
    id: 'booking-4',
    listingId: 'de-beauvoir-artist',
    checkIn: '2027-01-10',
    checkOut: '2027-01-14',
    nights: 4,
    total: 200,
    cardBrand: 'Visa',
    cardLast4: '4242',
    status: 'upcoming',
  },
];
