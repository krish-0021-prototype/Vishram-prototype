import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ListingCard } from '@/components/listing-card';
import { listings } from '@/lib/data';
import { Home as HomeIcon, Search, BedDouble } from 'lucide-react';

export default function HomePage() {
  const featuredListings = listings.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/seed/1/1200/800"
          alt="Pilgrims resting"
          fill
          className="object-cover -z-10 brightness-75"
          priority
          data-ai-hint="peaceful landscape"
        />
        <div className="container px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Rest safely for one night during Maha Kumbh
          </h1>
        </div>
      </section>

      <section id="featured-stays" className="py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/search">Show more stays</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-24 bg-secondary/50">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Simple, Safe, and Secure
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center flex flex-col items-center">
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                  <Search className="h-8 w-8" />
                </div>
                <h3 className="font-headline text-xl font-semibold mt-4">Find a Stay</h3>
                <p className="mt-2 text-muted-foreground">
                  Search for available spaces by location, date, and group size.
                </p>
            </div>
            <div className="text-center flex flex-col items-center">
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                  <BedDouble className="h-8 w-8" />
                </div>
                <h3 className="font-headline text-xl font-semibold mt-4">Book Your Spot</h3>
                <p className="mt-2 text-muted-foreground">
                  Confirm your details and secure your one-night stay with a
                  simple booking process.
                </p>
            </div>
            <div className="text-center flex flex-col items-center">
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                  <HomeIcon className="h-8 w-8" />
                </div>
                <h3 className="font-headline text-xl font-semibold mt-4">Rest Easy</h3>
                <p className="mt-2 text-muted-foreground">
                  Arrive at your host&apos;s home for a safe and peaceful
                  night&apos;s rest.
                </p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/signup">Become a Host</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
