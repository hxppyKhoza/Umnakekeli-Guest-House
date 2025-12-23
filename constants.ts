
import { Room, NavLink } from './types';

export const BUSINESS_NAME = "UMNAKEKELI GUESTHOUSE";
export const ADDRESS = "148 Selborne Street, Devon, Gauteng, South Africa";
export const PHONE = "081 758 8609";
export const EMAIL = "bookings@umnakekeli.co.za";
export const WHATSAPP = "27817588609";

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#/' },
  { label: 'Rooms', href: '#/rooms' },
  { label: 'About Us', href: '#/about' },
  { label: 'Location', href: '#/location' },
  { label: 'Contact', href: '#/contact' },
];

export const ROOMS: Room[] = [
  {
    id: 'standard-double',
    name: 'Standard Double Room',
    description: 'A cozy and affordable room perfect for short stays. Features a queen-sized bed and garden view.',
    price: 850,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800',
    capacity: 2,
    amenities: ['Wi-Fi', 'Coffee Station', 'Secure Parking', 'En-suite Bathroom']
  },
  {
    id: 'deluxe-suite',
    name: 'Deluxe Executive Suite',
    description: 'Our premium offering with extra space, a king-sized bed, and high-end finishes for the discerning traveler.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800',
    capacity: 2,
    amenities: ['Wi-Fi', 'Smart TV', 'Air Conditioning', 'Breakfast Included', 'Mini Fridge']
  },
  {
    id: 'family-unit',
    name: 'Family Garden Unit',
    description: 'Spacious unit designed for families, featuring two separate beds and direct access to the courtyard.',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800',
    capacity: 4,
    amenities: ['Wi-Fi', 'Kitchenette', 'Private Entrance', 'Parking', 'DSTV']
  }
];
