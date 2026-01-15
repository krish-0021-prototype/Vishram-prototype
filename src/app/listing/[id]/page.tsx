'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import { listings } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Star,
  MapPin,
  Users,
  Calendar as CalendarIcon,
  ShowerHead,
  GlassWater,
  Zap,
  Minus,
  Plus
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const amenityIcons = {
  washroom: { icon: ShowerHead, label: 'Washroom' },
  water: { icon: GlassWater, label: 'Drinking Water' },
  charging: { icon: Zap, label: 'Charging Point' },
};

export default function ListingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const listing = listings.find((l) => l.id === params.id);

  const [date, setDate] = React.useState<Date>();
  const [guests, setGuests] = React.useState(2);

  if (!listing) {
    notFound();
  }
  
  const handleBooking = () => {
    const params = new URLSearchParams();
    if (date) params.set('date', format(date, 'yyyy-MM-dd'));
    params.set('guests', String(guests));
    router.push(`/book/${listing.id}?${params.toString()}`);
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6">
      <div className="mb-4">
        <h1 className="text-2xl md:text-3xl font-bold font-headline">
          {listing.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground mt-1">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-foreground fill-foreground" />
            <span className="font-medium">{listing.rating}</span>
            <span className="text-muted-foreground">({listing.reviews} reviews)</span>
          </div>
          <span className="text-muted-foreground">·</span>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span className="underline">{listing.location}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-rows-2 gap-2 h-[50vh] mb-8">
        <div className="md:row-span-2 rounded-l-xl overflow-hidden">
            <Image
              src={listing.images[0].url}
              alt={`${listing.title} - image 1`}
              width={800}
              height={500}
              className="w-full h-full object-cover"
              data-ai-hint={listing.images[0].hint}
            />
        </div>
        <div className="rounded-tr-xl overflow-hidden">
             <Image
              src={listing.images[1].url}
              alt={`${listing.title} - image 2`}
              width={400}
              height={250}
              className="w-full h-full object-cover"
              data-ai-hint={listing.images[1].hint}
            />
        </div>
        <div className="rounded-br-xl overflow-hidden">
            <Image
              src={listing.images[2].url}
              alt={`${listing.title} - image 3`}
              width={400}
              height={250}
              className="w-full h-full object-cover"
              data-ai-hint={listing.images[2].hint}
            />
        </div>
      </div>


      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <div className="space-y-8">
            <div className="pb-8 border-b">
                <h2 className="text-xl font-semibold mb-1">{listing.type === 'hall' ? 'Hall space' : 'Room'} in {listing.location.split(',')[0]}</h2>
                <p className="text-muted-foreground">Up to {listing.maxGuests} guests</p>
            </div>

            <div className="pb-8 border-b">
              <h2 className="text-xl font-semibold mb-4">About this space</h2>
              <p className="text-muted-foreground">{listing.description}</p>
            </div>
            
            <div className="pb-8 border-b">
              <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map((amenity) => {
                  const amenityInfo = amenityIcons[amenity];
                  if (!amenityInfo) return null;
                  const Icon = amenityInfo.icon;
                  return (
                    <div key={amenity} className="flex items-center gap-3">
                      <Icon className="w-6 h-6 text-foreground" />
                      <span className="text-foreground">{amenityInfo.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-24 shadow-xl rounded-xl border-2 p-2">
            <CardHeader>
              <CardTitle className="text-xl">
                <span className="font-bold">₹{listing.price}</span>
                <span className="text-base font-normal text-muted-foreground"> / night</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="grid gap-2 border rounded-lg">
                 <Popover>
                  <PopoverTrigger asChild>
                    <button
                      className={cn(
                        'w-full text-left font-normal p-3',
                        !date && 'text-muted-foreground'
                      )}
                    >
                      <span className='block text-xs font-semibold'>DATE</span>
                      {date ? format(date, 'PPP') : <span>Pick a date</span>}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      captionLayout="dropdown-buttons"
                      fromYear={new Date().getFullYear()}
                      toYear={new Date().getFullYear() + 5}
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <Separator />
                <div className="flex items-center justify-between p-3">
                    <div>
                      <span className='block text-xs font-semibold'>GUESTS</span>
                      <span className="font-normal">{guests} guests</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(Math.max(2, guests - 1))}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{guests}</span>
                         <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(Math.min(listing.maxGuests, guests + 1))}>
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
               </div>
              <Button size="lg" className="w-full h-12 text-base" onClick={handleBooking} disabled={!date}>
                Book
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                You won&apos;t be charged yet
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
