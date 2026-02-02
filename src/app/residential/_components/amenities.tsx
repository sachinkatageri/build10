"use client";

import { Award, Flower, Users, Home, Shield, ParkingSquare } from 'lucide-react';
import React from 'react';

const amenities = [
    {
        icon: Award,
        title: "Quality Construction",
        description: "Homes built with the finest materials and superior craftsmanship for lasting value.",
    },
    {
        icon: Flower,
        title: "Lush Landscaping",
        description: "Beautifully designed green spaces and gardens for a serene living environment.",
    },
    {
        icon: Users,
        title: "Community Hall",
        description: "Spacious halls for social gatherings, events, and community activities.",
    },
    {
        icon: Home,
        title: "Modern Clubhouse",
        description: "Featuring a gym, swimming pool, and indoor games for recreation.",
    },
    {
        icon: Shield,
        title: "24/7 Security",
        description: "Advanced security systems and personnel to ensure a safe and secure community.",
    },
    {
        icon: ParkingSquare,
        title: "Ample Parking",
        description: "Convenient and spacious parking facilities for residents and visitors.",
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
