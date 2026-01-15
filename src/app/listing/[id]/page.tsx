'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import { listings } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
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
    <div className="container mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Carousel className="w-full mb-4">
            <CarouselContent>
              {listing.images.map((image, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <Image
                      src={image.url}
                      alt={`${listing.title} - image ${index + 1}`}
                      width={800}
                      height={500}
                      className="w-full h-auto aspect-[16/10] object-cover"
                      data-ai-hint={image.hint}
                    />
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>

          <div className="space-y-6">
             <h1 className="text-3xl md:text-4xl font-bold font-headline">
              {listing.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{listing.location}</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="font-medium text-foreground">{listing.rating}</span>
                <span>({listing.reviews} reviews)</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>Up to {listing.maxGuests} guests</span>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-2xl font-bold font-headline mb-4">About this space</h2>
              <p className="text-muted-foreground">{listing.description}</p>
            </div>

            <Separator />
            
            <div>
              <h2 className="text-2xl font-bold font-headline mb-4">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map((amenity) => {
                  const amenityInfo = amenityIcons[amenity];
                  if (!amenityInfo) return null;
                  const Icon = amenityInfo.icon;
                  return (
                    <div key={amenity} className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="text-foreground">{amenityInfo.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-24 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">
                <span className="font-bold">₹{listing.price}</span>
                <span className="text-base font-normal text-muted-foreground"> / night</span>
              </CardTitle>
              <CardDescription>Book your one-night stay.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="grid gap-2">
                 <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !date && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, 'PPP') : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
               </div>
               <div className="grid gap-2">
                <div className="flex items-center justify-between p-3 border rounded-md">
                    <span className="font-medium">Guests</span>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setGuests(Math.max(2, guests - 1))}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{guests}</span>
                         <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setGuests(Math.min(listing.maxGuests, guests + 1))}>
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
               </div>
              <Button size="lg" className="w-full" onClick={handleBooking} disabled={!date}>
                Book Now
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
