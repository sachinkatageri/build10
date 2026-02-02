"use client";

import React from 'react';
import { Wifi, Users, Printer, ParkingSquare, Armchair, Coffee } from 'lucide-react';

const amenities = [
    {
        icon: Wifi,
        title: "High Speed WiFi",
        description: "High-Speed Wifi, HDTVs everything you need to do your best work.",
    },
    {
        icon: Armchair,
        title: "Comfy Workstation",
        description: "Connect with other people and share your skills for better and quick growth.",
    },
    {
        icon: Users,
        title: "Meeting Rooms",
        description: "Come up with great ideas and engage in valuable discussions in meeting rooms.",
    },
    {
        icon: Printer,
        title: "Printer",
        description: "Printing and scanning facilities available without any extra cost.",
    },
    {
        icon: Coffee,
        title: "Pantry",
        description: "Lounge, kitchen, breakout rooms, and more. mix of both work tables and lounge seating.",
    },
    {
        icon: ParkingSquare,
        title: "Parking",
        description: "Avoid morning hassle with easy and convenient parking area availability.",
    },
]

export default function Amenities() {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
                    {amenities.map((amenity, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <amenity.icon className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-bold text-lg mb-1">{amenity.title}</h3>
                                <p className="text-muted-foreground">{amenity.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
