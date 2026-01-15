import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ConfirmationPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] py-12 px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-green-100 text-green-700 p-3 rounded-full w-fit">
            <CheckCircle className="h-10 w-10" />
          </div>
          <CardTitle className="text-2xl font-headline mt-4">
            Booking Confirmed!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Your stay has been successfully booked. You will receive a confirmation
            email shortly with all the details.
          </p>
          <Button asChild className="w-full">
            <Link href="/dashboard">View My Bookings</Link>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <Link href="/search">Find Another Stay</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
