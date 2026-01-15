'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar as CalendarIcon, Users, Minus, Plus, Search } from 'lucide-react';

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

export function SearchBar() {
  const router = useRouter();
  const [date, setDate] = React.useState<Date>();
  const [guests, setGuests] = React.useState(2);
  const [location, setLocation] = React.useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (date) params.set('date', format(date, 'yyyy-MM-dd'));
    params.set('guests', String(guests));
    router.push(`/search?${params.toString()}`);
  };

  return (
    <Card className="w-full">
      <CardContent className="p-2">
        <div className="grid grid-cols-1 md:grid-cols-10 gap-2 items-center">
          <div className="md:col-span-4 flex items-center gap-2 p-2 rounded-md hover:bg-secondary/50">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Where to?"
              className="border-0 focus-visible:ring-0 shadow-none p-0 h-auto"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="hidden md:block h-8 border-l border-border" />

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'ghost'}
                className={cn(
                  'md:col-span-2 justify-start text-left font-normal h-auto p-2 hover:bg-secondary/50',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-5 w-5" />
                {date ? format(date, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <div className="hidden md:block h-8 border-l border-border" />
          
          <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" className="md:col-span-2 justify-start text-left font-normal h-auto p-2 hover:bg-secondary/50">
                    <Users className="mr-2 h-5 w-5" />
                    <span>{guests} guests</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48">
                <div className="flex items-center justify-between">
                    <span className="font-medium">Guests</span>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setGuests(Math.max(2, guests - 1))}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{guests}</span>
                         <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setGuests(guests + 1)}>
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Group bookings only (no solo travelers).</p>
            </PopoverContent>
          </Popover>

          <div className="md:col-span-1">
            <Button className="w-full" onClick={handleSearch}>
              <Search className="h-5 w-5 md:hidden" />
              <span className="hidden md:inline">Search</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
