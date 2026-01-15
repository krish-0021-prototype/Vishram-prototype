import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, Check, X } from 'lucide-react';
import { bookings } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Booking } from '@/lib/types';

const statusStyles = {
    requested: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Bookings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Booking Requests</CardTitle>
          <CardDescription>
            Manage booking requests for your properties.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Guest</TableHead>
                <TableHead>Listing</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-center">Guests</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking: Booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={booking.travelerAvatarUrl} />
                        <AvatarFallback>
                          {booking.travelerName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{booking.travelerName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                        <div className="font-medium">{booking.listingTitle}</div>
                        <div className="text-sm text-muted-foreground">{booking.listingLocation}</div>
                    </div>
                  </TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell className="text-center">{booking.guests}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className={cn("capitalize", statusStyles[booking.status])}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {booking.status === 'requested' && (
                          <>
                            <DropdownMenuItem><Check className="mr-2 h-4 w-4 text-green-500"/>Confirm</DropdownMenuItem>
                            <DropdownMenuItem><X className="mr-2 h-4 w-4 text-red-500"/>Cancel</DropdownMenuItem>
                          </>
                        )}
                        {booking.status !== 'requested' && (
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
