import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';

import type { Listing } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from './ui/badge';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/listing/${listing.id}`}>
      <Card className="overflow-hidden h-full flex flex-col group transition-all hover:shadow-lg">
        <CardHeader className="p-0 relative">
          <Image
            src={listing.images[0].url}
            alt={listing.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover transition-transform group-hover:scale-105"
            data-ai-hint={listing.images[0].hint}
          />
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-semibold leading-snug mb-2 truncate group-hover:text-primary">
            {listing.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground truncate">{listing.location}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center">
          <div>
            <span className="font-bold text-lg">₹{listing.price}</span>
            <span className="text-sm text-muted-foreground"> / night</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="text-sm font-medium">{listing.rating}</span>
            <span className="text-sm text-muted-foreground">({listing.reviews})</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
