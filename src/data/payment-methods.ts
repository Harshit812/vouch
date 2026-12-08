export type PaymentMethod = {
  id: string;
  brand: string;
  last4: string;
  holder: string;
};

export const paymentMethods: PaymentMethod[] = [
  { id: 'card-visa', brand: 'Visa', last4: '4242', holder: 'Harshit' },
  { id: 'card-mc', brand: 'Mastercard', last4: '8821', holder: 'Harshit' },
];
