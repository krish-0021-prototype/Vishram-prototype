'use client';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useSearchParams, useRouter } from 'next/navigation';
import { listings } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import { Calendar, Users, Star, MapPin } from 'lucide-react';

function BookingPageContent({ params }: { params: { id: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const listing = listings.find((l) => l.id === params.id);
  
  const dateStr = searchParams.get('date');
  const guestsStr = searchParams.get('guests');

  if (!listing || !dateStr || !guestsStr) {
    notFound();
  }
  
  const date = new Date(dateStr);
  const guests = parseInt(guestsStr);
  const serviceFee = 50;
  const totalPrice = listing.price + serviceFee;
  
  const handleConfirm = () => {
    // Mock payment processing
    router.push('/confirmation');
  };

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold font-headline mb-8">Confirm and Pay</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Your Stay</h2>
          <Card>
            <CardHeader className="flex flex-row gap-4 space-y-0 p-4">
              <Image
                src={listing.images[0].url}
                alt={listing.title}
                width={120}
                height={80}
                className="rounded-lg object-cover aspect-[3/2]"
                data-ai-hint={listing.images[0].hint}
              />
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{listing.type === 'hall' ? 'Hall' : 'Room'} in {listing.location.split(',')[0]}</p>
                <h3 className="font-semibold">{listing.title}</h3>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span className="font-medium">{listing.rating}</span>
                  <span className="text-muted-foreground">({listing.reviews} reviews)</span>
                </div>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="p-4 space-y-4">
              <h3 className="font-semibold">Your booking details</h3>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4"/> Date</span>
                <span>{format(date, 'PPP')}</span>
              </div>
               <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><Users className="h-4 w-4"/> Guests</span>
                <span>{guests} guests</span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Price Details</h2>
          <Card>
            <CardContent className="p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">₹{listing.price} x 1 night</span>
                <span>₹{listing.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform fee</span>
                <span>₹{serviceFee}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-bold">
                <span>Total (INR)</span>
                <span>₹{totalPrice}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button size="lg" className="w-full" onClick={handleConfirm}>
                Confirm and Pay
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>By clicking "Confirm and Pay", you agree to our <Link href="#" className="underline">Terms of Service</Link>.</p>
      </div>
    </div>
  );
}

export default function BookPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<div>Loading booking details...</div>}>
      <BookingPageContent params={params} />
    </Suspense>
  )
}
