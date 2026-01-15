import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { UploadCloud } from 'lucide-react';

export default function OnboardingPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">List Your Space</h1>
        <p className="text-muted-foreground">
          Follow the steps below to create your listing.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Listing Details</CardTitle>
          <CardDescription>
            Provide information about the space you want to list.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Listing Title</Label>
                <Input id="title" placeholder="e.g., Cozy hall near temple" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="space-type">Space Type</Label>
                <Select>
                  <SelectTrigger id="space-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hall">Hall</SelectItem>
                    <SelectItem value="room">Room</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="location">Location / Address</Label>
              <Input id="location" placeholder="Full address" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Tell travelers about your space." />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="max-guests">Max Guests</Label>
                <Input id="max-guests" type="number" min="2" placeholder="e.g., 5" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price per night (INR)</Label>
                <Input id="price" type="number" placeholder="e.g., 300" />
              </div>
            </div>
            
            <div className="grid gap-2">
                <Label>Amenities</Label>
                <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="amenity-washroom" />
                        <label htmlFor="amenity-washroom" className="text-sm font-medium leading-none">Washroom</label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="amenity-water" />
                        <label htmlFor="amenity-water" className="text-sm font-medium leading-none">Drinking Water</label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="amenity-charging" />
                        <label htmlFor="amenity-charging" className="text-sm font-medium leading-none">Charging Point</label>
                    </div>
                </div>
            </div>

            <div className="grid gap-2">
                <Label>Upload Photos</Label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Drag & drop or click to upload 1-3 photos</p>
                    <Button variant="outline" className="mt-4">Select Files</Button>
                </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Create Listing
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
