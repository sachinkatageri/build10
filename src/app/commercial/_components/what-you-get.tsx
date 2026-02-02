
import { Star, ShieldCheck, Headset, TicketPercent, TicketX } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const benefits = [
    {
        icon: <Star className="h-6 w-6 text-primary" />,
        text: "Exclusive pricing for BuildersInfo members"
    },
    {
        icon: <ShieldCheck className="h-6 w-6 text-primary" />,
        text: "Verified Spaces and Trusted Partners"
    },
    {
        icon: <TicketX className="h-6 w-6 text-primary" />,
        text: "No booking service fee"
    },
    {
        icon: <Headset className="h-6 w-6 text-primary" />,
        text: "100% offline support"
    },
    {
        icon: <TicketPercent className="h-6 w-6 text-primary" />,
        text: "Exclusive Brand Coupon Codes"
    }
]

export default function WhatYouGet() {
    return (
        <section className="py-16 relative overflow-hidden bg-muted/30">
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-yellow-400/10 dark:bg-yellow-900/20 rounded-full -z-0"></div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-yellow-400/10 dark:bg-yellow-900/20 rounded-full -z-0"></div>
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative flex justify-center">
                         <div className="w-[450px] h-[450px] relative rounded-full overflow-hidden shadow-2xl">
                             <Image 
                                src="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbyUyMHdvcmtpbmd8ZW58MHx8fHwxNzY4OTgxMTUzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="People working in a coworking space"
                                fill
                                className="object-cover"
                                data-ai-hint="coworking space"
                            />
                        </div>
                    </div>
                    <div>
                        <div className="inline-block relative mb-8">
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-yellow-400/50 rounded-full -z-10"></div>
                            <h2 className="text-3xl font-bold font-headline relative z-10">What You Get From Us</h2>
                            <div className="absolute -bottom-2 left-0 w-24 h-1 bg-primary"></div>
                        </div>
                        <ul className="space-y-6">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-center gap-4">
                                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg bg-primary/10">
                                        {benefit.icon}
                                    </div>
                                    <span className="font-medium text-lg text-muted-foreground">{benefit.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
