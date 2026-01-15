'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SearchBar } from '@/components/search-bar';
import { ListingCard } from '@/components/listing-card';
import { listings } from '@/lib/data';
import type { Listing } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ListFilter } from 'lucide-react';
import React from 'react';

function SearchResults() {
  const searchParams = useSearchParams();
  const location = searchParams.get('location') || '';
  const [sortOption, setSortOption] = React.useState('rating');

  // Filtering and sorting logic
  const filteredListings = listings
    .filter((listing) =>
      listing.location.toLowerCase().includes(location.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortOption) {
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'rating':
        default:
          return b.rating - a.rating;
      }
    });

  return (
    <div className="container px-4 md:px-6 py-8">
      <div className="mb-8">
        <SearchBar />
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-headline">
          {location ? `Stays in ${location}` : 'All Stays'} ({filteredListings.length} found)
        </h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="shrink-0">
              <ListFilter className="mr-2 h-4 w-4" />
              Sort by
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={sortOption} onValueChange={setSortOption}>
              <DropdownMenuRadioItem value="rating">Best rating</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="price_asc">Price: low to high</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="price_desc">Price: high to low</DropdownMenuRadioİtem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((listing: Listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold mb-2">No Stays Found</h2>
          <p className="text-muted-foreground">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
