import Image from 'next/image';
import Link from 'next/link';
import { Star, Users } from 'lucide-react';

import type { Listing } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from './ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/listing/${listing.id}`} className="group block">
      <Card className="overflow-hidden h-full flex flex-col border-none shadow-none rounded-xl bg-transparent">
        <CardHeader className="p-0 relative rounded-xl overflow-hidden">
          <Carousel className="w-full">
            <CarouselContent>
              {listing.images.map((image, index) => (
                <CarouselItem key={index}>
                  <Image
                    src={image.url}
                    alt={listing.title}
                    width={600}
                    height={400}
                    className="w-full aspect-[4/3.5] object-cover transition-transform group-hover:scale-105"
                    data-ai-hint={image.hint}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16 hidden group-hover:flex" />
            <CarouselNext className="mr-16 hidden group-hover:flex" />
          </Carousel>
        </CardHeader>
        <CardContent className="p-0 pt-3 flex-grow">
          <div className="flex justify-between items-start">
            <p className="font-semibold text-base text-foreground truncate">{listing.location}</p>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-3.5 h-3.5 fill-foreground text-foreground" />
              <span className="text-sm">{listing.rating}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{listing.title}</p>
          <div className="mt-2">
            <span className="font-semibold text-base">₹{listing.price}</span>
            <span className="text-sm text-muted-foreground"> / night</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
