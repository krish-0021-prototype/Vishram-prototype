import type { Listing, Booking } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
    const placeholder = PlaceHolderImages.find(p => p.id === id);
    if (!placeholder) return { id: 'default', url: 'https://picsum.photos/seed/default/600/400', hint: 'placeholder' };
    return { id: placeholder.id, url: placeholder.imageUrl, hint: placeholder.imageHint };
}

export const listings: Listing[] = [
  {
    id: '1',
    ownerId: 'owner1',
    title: 'Peaceful Hall in Varanasi',
    location: 'Varanasi, Uttar Pradesh',
    price: 300,
    maxGuests: 5,
    amenities: ['washroom', 'water'],
    images: [getImage('hall-1'), getImage('living-room-1'), getImage('house-exterior-1')],
    type: 'hall',
    available: true,
    rating: 4.8,
    reviews: 15,
    description: 'A spacious and clean hall near the main ghats. Perfect for groups of pilgrims looking for a safe place to rest for the night. We provide clean drinking water and access to a shared washroom.'
  },
  {
    id: '2',
    ownerId: 'owner2',
    title: 'Cozy Room in Ayodhya',
    location: 'Ayodhya, Uttar Pradesh',
    price: 450,
    maxGuests: 3,
    amenities: ['washroom', 'water', 'charging'],
    images: [getImage('bedroom-1'), getImage('simple-room-1'), getImage('apartment-exterior-1')],
    type: 'room',
    available: true,
    rating: 4.9,
    reviews: 22,
    description: 'A private room in our family home. Ideal for a small family or group. We offer a clean, secure space with an attached washroom, drinking water, and a charging point for your devices.'
  },
  {
    id: '3',
    ownerId: 'owner3',
    title: 'Simple Stay near Haridwar',
    location: 'Haridwar, Uttarakhand',
    price: 250,
    maxGuests: 8,
    amenities: ['water'],
    images: [getImage('simple-room-2'), getImage('hall-2'), getImage('house-exterior-2')],
    type: 'hall',
    available: false,
    rating: 4.5,
    reviews: 8,
    description: 'A very basic but large hall space for budget-conscious travelers. We provide mats for sleeping and safe drinking water. Please note, washroom facilities are very basic.'
  },
  {
    id: '4',
    ownerId: 'owner4',
    title: 'Family Room in Prayagraj',
    location: 'Prayagraj, Uttar Pradesh',
    price: 500,
    maxGuests: 4,
    amenities: ['washroom', 'water', 'charging'],
    images: [getImage('bedroom-2'), getImage('living-room-2'), getImage('house-exterior-1')],
    type: 'room',
    available: true,
    rating: 4.7,
    reviews: 31,
    description: 'Comfortable and clean room in a quiet residential area. We are a family happy to host fellow devotees. All basic amenities are provided for a comfortable one-night stay.'
  },
  {
    id: '5',
    ownerId: 'owner1',
    title: 'Shared Space near Kashi Temple',
    location: 'Varanasi, Uttar Pradesh',
    price: 200,
    maxGuests: 10,
    amenities: ['washroom', 'water'],
    images: [getImage('prayer-hall-1'), getImage('simple-room-1'), getImage('house-exterior-2')],
    type: 'hall',
    available: true,
    rating: 4.6,
    reviews: 19,
    description: 'Large, shared hall space just a short walk from the Kashi Vishwanath Temple corridor. A simple, safe, and affordable option for large groups.'
  }
];

export const bookings: Booking[] = [
    {
        id: 'booking1',
        listingId: '1',
        listingTitle: 'Peaceful Hall in Varanasi',
        listingLocation: 'Varanasi, Uttar Pradesh',
        travelerId: 'traveler1',
        travelerName: 'Anjali Sharma & Family',
        travelerAvatarUrl: 'https://picsum.photos/seed/t1/40/40',
        date: '2024-11-15',
        guests: 4,
        status: 'confirmed'
    },
    {
        id: 'booking2',
        listingId: '1',
        listingTitle: 'Peaceful Hall in Varanasi',
        listingLocation: 'Varanasi, Uttar Pradesh',
        travelerId: 'traveler2',
        travelerName: 'Suresh Patel Group',
        travelerAvatarUrl: 'https://picsum.photos/seed/t2/40/40',
        date: '2024-11-18',
        guests: 5,
        status: 'requested'
    },
    {
        id: 'booking3',
        listingId: '5',
        listingTitle: 'Shared Space near Kashi Temple',
        listingLocation: 'Varanasi, Uttar Pradesh',
        travelerId: 'traveler3',
        travelerName: 'Mina Devi & Party',
        travelerAvatarUrl: 'https://picsum.photos/seed/t3/40/40',
        date: '2024-11-20',
        guests: 8,
        status: 'completed'
    },
     {
        id: 'booking4',
        listingId: '1',
        listingTitle: 'Peaceful Hall in Varanasi',
        listingLocation: 'Varanasi, Uttar Pradesh',
        travelerId: 'traveler4',
        travelerName: 'Gupta Family',
        travelerAvatarUrl: 'https://picsum.photos/seed/t4/40/40',
        date: '2024-11-21',
        guests: 3,
        status: 'cancelled'
    }
]
