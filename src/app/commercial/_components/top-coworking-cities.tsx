"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";

const mainCity = {
    name: "Gurugram",
    imageUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxvZmZpY2V8ZW58MHx8fHwxNzY5ODg1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "coworking space",
};

const otherCities = [
    { name: "Bangalore", imageUrl: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8b2ZmaWNlJTIwfGVufDB8fHx8MTc2ODk4MTMxOHww&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "meeting room" },
    { name: "Mumbai", imageUrl: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxvZmZpY2V8ZW58MHx8fHwxNzY5ODg1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "lounge area" },
    { name: "Hyderabad", imageUrl: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxvZmZpY2V8ZW58MHx8fHwxNzY5ODg1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "shared office" },
    { name: "Pune", imageUrl: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNnx8b2ZmaWNlfGVufDB8fHx8MTc2OTg4NTM5N3ww&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "office kitchen" },
    { name: "Delhi", imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxvZmZpY2V8ZW58MHx8fHwxNzY5NTA3OTU1fDA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "dedicated desks" },
    { name: "Ahmedabad", imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxvZmZpY2V8ZW58MHx8fHwxNzY5NTA3OTU1fDA&ixlib=rb-4.1.0&q=80&w=1080", imageHint: "creative workspace" },
];

const CityImageCard = ({ name, imageUrl, imageHint, className }: { name: string, imageUrl: string, imageHint: string, className?: string }) => (
    <div className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}>
        <Image
            src={imageUrl}
            alt={`Coworking space in ${name}`}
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

export default function TopCoworkingCities({ title }: { title: string }) {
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
