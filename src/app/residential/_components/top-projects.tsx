"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { MapPin, ExternalLink, Bed, Bath, Square } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    name: 'Prestige Falcon City',
    location: 'Kanakapura Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'modern apartment',
    specs: ['2, 3, 4 BHK', '1204-2720 sq.ft.'],
    price: '1.25 Cr',
  },
  {
    name: 'Sobha Dream Acres',
    location: 'Panathur, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'apartment complex',
    specs: ['1, 2 BHK', '645-1210 sq.ft.'],
    price: '65 Lac',
  },
  {
    name: 'Godrej Eternity',
    location: 'Kanakapura Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'residential building',
    specs: ['2, 3 BHK', '1000-1900 sq.ft.'],
    price: '90 Lac',
  },
   {
    name: 'Brigade Exotica',
    location: 'Old Madras Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1593714649714-55a7b310b1a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxyZXNpZGVudGlhbCUyMGJ1aWxkaW5nfGVufDB8fHx8MTc2OTg5MjM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'luxury apartment',
    specs: ['3, 4, 5 BHK', '2640-5930 sq.ft.'],
    price: '3.5 Cr',
  },
];

const SpecIcon = ({ name }: { name: string }) => {
  if (name.includes('BHK')) {
      return <Bed className="h-4 w-4 text-muted-foreground" />;
  }
  if (name.includes('sq.ft.')) {
      return <Square className="h-4 w-4 text-muted-foreground" />;
  }
  return null;
};


export default function TopProjects() {
  const title = "Top Projects in Bengaluru";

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
            {projects.map((space, index) => (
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
                      {space.specs.map(spec => (
                        <div key={spec} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <SpecIcon name={spec} />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-4 border-t flex justify-between items-center">
                      <div>
                        <p className="text-xs text-muted-foreground">Starting from</p>
                        <p className="font-bold text-primary">₹{space.price}*</p>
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
