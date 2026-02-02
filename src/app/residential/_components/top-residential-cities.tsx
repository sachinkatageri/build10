"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";

const mainCity = {
    name: "Bangalore",
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx2aWxsYXxlbnwwfHx8fDE3Njk4ODg1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "residential building",
};

const otherCities = [
    { name: "Hyderabad", imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "apartment interior" },
    { name: "Mumbai", imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "modern house" },
    { name: "Pune", imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "suburban home" },
    { name: "Delhi", imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "luxury villa" },
    { name: "Chennai", imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "family house" },
    { name: "Kolkata", imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxyZXNpZGVudGlhbHxlbnwwfHx8fDE3Njk4OTIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "apartment complex" },
];

const CityImageCard = ({ name, imageUrl, imageHint, className }: { name: string, imageUrl: string, imageHint: string, className?: string }) => (
    <div className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}>
        <Image
            src={imageUrl}
            alt={`Residential property in ${name}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span className="font-semibold">{name}</span>
        </div>
    </div>
);

export default function TopResidentialCities({ title }: { title: string }) {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="inline-block relative">
                         <h2 className="text-3xl font-bold font-headline">{title}</h2>
                         <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent/30 rounded-full -z-10"></div>
                    </div>
                    <div className="w-24 h-1.5 bg-primary mx-auto mt-2"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-3 gap-6">
                    <CityImageCard
                        name={mainCity.name}
                        imageUrl={mainCity.imageUrl}
                        imageHint={mainCity.imageHint}
                        className="md:col-span-2 md:row-span-3 h-full min-h-[400px] md:min-h-0"
                    />
                    {otherCities.map((city) => (
                        <CityImageCard
                            key={city.name}
                            name={city.name}
                            imageUrl={city.imageUrl}
                            imageHint={city.imageHint}
                            className="aspect-[4/3]"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
