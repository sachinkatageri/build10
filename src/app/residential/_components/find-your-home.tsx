"use client";

import { Mail } from 'lucide-react';
import Image from 'next/image';

export default function FindYourHome() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="space-y-4 p-8 md:p-12">
              <h2 className="text-3xl font-bold font-headline text-foreground">Find your Dream Home with BuildersInfo</h2>
              <p className="text-muted-foreground">
                Just drop us an email with your requirements – Property Type, Location, Budget… and our team will connect back with you within 24 Hrs with the best possible options.
              </p>
              <a href="mailto:support@buildersinfo.in" className="flex items-center gap-2 font-semibold text-foreground hover:text-primary">
                <Mail className="h-5 w-5" />
                <span>support@buildersinfo.in</span>
              </a>
            </div>
            <div className="relative h-64 md:h-full w-full min-h-[300px]">
              <Image 
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Modern house" 
                fill
                className="object-cover"
                data-ai-hint="modern house"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
