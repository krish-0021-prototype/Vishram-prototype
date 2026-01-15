export interface Listing {
  id: string;
  ownerId: string;
  title: string;
  location: string;
  price: number;
  maxGuests: number;
  amenities: ('washroom' | 'water' | 'charging')[];
  images: { id: string, url: string, hint: string }[];
  type: 'hall' | 'room';
  available: boolean;
  rating: number;
  reviews: number;
  description: string;
}

export interface User {
  uid: string;
  role: 'traveler' | 'homeowner';
  name: string;
  phone: string;
  avatarUrl?: string;
}

export interface Booking {
  id: string;
  listingId: string;
  listingTitle: string;
  listingLocation: string;
  travelerId: string;
  travelerName: string;
  travelerAvatarUrl?: string;
  date: string;
  guests: number;
  status: 'requested' | 'confirmed' | 'completed' | 'cancelled';
}
