"use client";

import { Mail } from 'lucide-react';
import Image from 'next/image';

export default function FindOfficeSpace() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="space-y-4 p-8 md:p-12">
              <h2 className="text-3xl font-bold font-headline text-foreground">Find your Office Space with BuildersInfo</h2>
              <p className="text-muted-foreground">
                Just drop us an email with your Office Space requirements – Number of Seat, Location, Start Date… and our team will connect back with you within 24 Hrs with the best possible options.
              </p>
              <a href="mailto:support@buildersinfo.in" className="flex items-center gap-2 font-semibold text-foreground hover:text-primary">
                <Mail className="h-5 w-5" />
                <span>support@buildersinfo.in</span>
              </a>
            </div>
            <div className="relative h-64 md:h-full w-full min-h-[300px]">
              <Image 
                src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxvZmZpY2V8ZW58MHx8fHwxNzY5ODg1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Email envelope" 
                fill
                className="object-cover"
                data-ai-hint="email envelope"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
