'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { useRouter, useSearchParams } from 'next/navigation';
import { MapPin, Calendar as CalendarIcon, Users, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Card, CardContent } from './ui/card';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

export function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [date, setDate] = React.useState<Date | undefined>(
    searchParams.get('date') ? new Date(searchParams.get('date')!) : undefined
  );
  const [guests, setGuests] = React.useState(
    searchParams.get('guests') ? parseInt(searchParams.get('guests')!) : 2
  );
  const [location, setLocation] = React.useState(searchParams.get('location') || '');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (date) params.set('date', format(date, 'yyyy-MM-dd'));
    params.set('guests', String(guests));
    router.push(`/search?${params.toString()}`);
  };
  
  const guestText = guests > 1 ? `${guests} guests` : '1 guest';

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:flex md:items-center bg-background border rounded-full shadow-md hover:shadow-lg transition-shadow md:divide-x w-full text-sm">
        <div className="group flex-1">
          <label htmlFor="location" className="font-semibold text-xs pl-8 pt-2 block">Where</label>
          <Input
            id="location"
            placeholder="Search destinations"
            className="border-0 focus-visible:ring-0 shadow-none p-0 h-auto bg-transparent pl-8 pb-2"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <div role="button" className="group flex-1 text-left px-4 py-2">
              <p className="font-semibold text-xs">Date</p>
              <p className={cn('text-muted-foreground', date && 'text-foreground')}>
                {date ? format(date, 'PPP') : <span>Add a date</span>}
              </p>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="center">
            <Calendar
              captionLayout="dropdown-buttons"
              fromYear={new Date().getFullYear()}
              toYear={new Date().getFullYear() + 5}
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
              disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))}
            />
          </PopoverContent>
        </Popover>
        
        <Popover>
          <PopoverTrigger asChild>
             <div role="button" className="group flex-1 text-left px-4 py-2 flex items-center justify-between">
              <div>
                <p className="font-semibold text-xs">Who</p>
                <p className="text-muted-foreground">{guestText}</p>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-64" align="end">
              <div className="flex items-center justify-between">
                  <span className="font-medium">Guests</span>
                  <input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                    className="w-20 text-center border rounded-md"
                  />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Group bookings only (no solo travelers).</p>
          </PopoverContent>
        </Popover>

        <div className="p-2">
            <Button size="icon" className="w-12 h-12 rounded-full" onClick={handleSearch}>
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
          </div>

      </div>
    </div>
  );
}
