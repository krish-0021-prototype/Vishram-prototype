import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { PlusCircle } from 'lucide-react';
import { listings } from '@/lib/data';

// Assuming the logged-in user is 'owner1'
const ownerListings = listings.filter((listing) => listing.ownerId === 'owner1');

export default function DashboardListingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold font-headline">My Listings</h1>
        <Button asChild>
          <Link href="/dashboard/onboarding">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Listing
          </Link>
        </Button>
      </div>

      {ownerListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ownerListings.map((listing) => (
            <Card key={listing.id} className="flex flex-col">
              <CardHeader className="p-0">
                 <Image
                    src={listing.images[0].url}
                    alt={listing.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover rounded-t-lg"
                    data-ai-hint={listing.images[0].hint}
                  />
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg font-semibold leading-snug mb-2">
                  {listing.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{listing.location}</p>
              </CardContent>
              <CardFooter className="p-4 border-t flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Switch id={`availability-${listing.id}`} defaultChecked={listing.available} />
                  <Label htmlFor={`availability-${listing.id}`} className="text-sm">
                    {listing.available ? 'Available' : 'Unavailable'}
                  </Label>
                </div>
                 <Button variant="outline" size="sm">Edit</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
         <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">No Listings Yet</h2>
          <p className="text-muted-foreground mb-4">Start by adding your first space for travelers.</p>
          <Button asChild>
            <Link href="/dashboard/onboarding">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Your First Listing
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
