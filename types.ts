
export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  capacity: number;
  amenities: string[];
}

export interface BookingDetails {
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  totalPrice: number;
}

export enum PaymentMethod {
  STRIPE = 'STRIPE',
  PAYFAST = 'PAYFAST'
}

export interface NavLink {
  label: string;
  href: string;
}
