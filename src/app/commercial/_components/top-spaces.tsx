
"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { MapPin, Wifi, Coffee, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const spaces = [
  {
    name: 'Connekt',
    location: 'Andheri East, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbyUyMHdvcmtpbmd8ZW58MHx8fHwxNzY4OTgxMTUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'coworking space',
    amenities: ['High speed WiFi', 'Coffee & Bar'],
    price: '9999',
  },
  {
    name: 'Innov8 Parinee Crescenzo',
    location: 'BKC, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1602595688238-9fffe12d5af3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxyb29tfGVufDB8fHx8MTc2OTg4NTM3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'office interior',
    amenities: ['High speed WiFi', 'Coffee & Bar'],
    price: '25999',
  },
  {
    name: 'Awfis Parinee Crescenzo',
    location: 'Bandra East, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxyb29tfGVufDB8fHx8MTc2OTg4NTM3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'modern office',
    amenities: ['High speed WiFi', 'Coffee & Bar'],
    price: '18999',
  },
   {
    name: 'Another Space',
    location: 'Juhu, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1590650153855-f155c424ddce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxvZmZpY2UlMjBpbnRlcmlvcnxlbnwwfHx8fDE3Njg5MjY0MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'office kitchen',
    amenities: ['High speed WiFi', 'Coffee & Bar'],
    price: '12500',
  },
];

const AmenityIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'High speed WiFi':
      return <Wifi className="h-4 w-4 text-muted-foreground" />;
    case 'Coffee & Bar':
      return <Coffee className="h-4 w-4 text-muted-foreground" />;
    default:
      return null;
  }
};


export default function TopSpaces({ selectedFilter }: { selectedFilter: string }) {
  const titleMap: Record<string, string> = {
    "managed-space": "Top Managed Spaces in Mumbai",
    "unmanaged-space": "Top Unmanaged Spaces in Mumbai",
    "coworking-dedicated": "Top Coworking Dedicated Spaces in Mumbai",
    "coworking-shared": "Top Coworking Shared Spaces in Mumbai",
    "price-per-desk": "Top Spaces by Price Per Desk in Mumbai",
    "price-per-sqft": "Top Spaces by Price Per Sqft in Mumbai",
    "no-of-seats": "Top Spaces by Number of Seats in Mumbai",
  };
  const title = titleMap[selectedFilter] || "Top Spaces in Mumbai";

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block relative">
             <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent rounded-full -z-10"></div>
             <h2 className="text-3xl font-bold font-headline">{title}</h2>
          </div>
          <div className="w-24 h-1.5 bg-primary mx-auto mt-2"></div>
        </div>

        <Carousel opts={{ align: 'start', loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {spaces.map((space, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="overflow-hidden group h-full flex flex-col shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={space.imageUrl}
                      alt={space.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={space.imageHint}
                    />
                  </div>
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold">{space.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-4 w-4 shrink-0" />
                      {space.location}
                    </p>
                    <div className="my-4 space-y-2 border-t pt-4">
                      {space.amenities.map(amenity => (
                        <div key={amenity} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <AmenityIcon name={amenity} />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-4 border-t flex justify-between items-center">
                      <div>
                        <p className="text-xs text-muted-foreground">Starting</p>
                        <p className="font-bold text-primary">₹{space.price}/-month</p>
                      </div>
                      <Link href="#" className="flex items-center text-sm font-semibold text-primary hover:underline">
                        Explore More <ExternalLink className="h-4 w-4 ml-1" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
    </section>
  );
}
