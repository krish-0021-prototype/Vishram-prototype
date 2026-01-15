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
import { SearchBar } from '@/components/search-bar';
import { ListingCard } from '@/components/listing-card';
import { listings } from '@/lib/data';
import { Home as HomeIcon, Search, BedDouble } from 'lucide-react';

export default function HomePage() {
  const featuredListings = listings.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/seed/1/1200/800"
          alt="Pilgrims resting"
          fill
          className="object-cover -z-10 brightness-50"
          priority
          data-ai-hint="peaceful landscape"
        />
        <div className="container px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold font-headline">
            A Safe Place to Rest for the Night
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
            Connecting pilgrims and travelers with local homeowners for a simple,
            one-night stay.
          </p>
          <div className="mt-8 max-w-4xl mx-auto">
            <SearchBar />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Simple, Safe, and Secure
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                  <Search className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline mt-4">Find a Stay</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Search for available spaces by location, date, and group size.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                  <BedDouble className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline mt-4">Book Your Spot</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Confirm your details and secure your one-night stay with a
                  simple booking process.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                  <HomeIcon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline mt-4">Rest Easy</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Arrive at your host&apos;s home for a safe and peaceful
                  night&apos;s rest.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/signup">Become a Host</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="featured-stays" className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Featured Stays
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild>
              <Link href="/search">View All Stays</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}