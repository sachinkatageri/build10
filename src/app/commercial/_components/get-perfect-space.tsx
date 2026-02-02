import { Button } from "@/components/ui/button";
import Image from "next/image";

const cities = [
    "Bangalore", "Hyderabad", "Mumbai", "Pune", "Delhi", "Noida", "Gurgaon"
];

export default function GetPerfectSpace({ title }: { title: string }) {
    return (
        <section className="relative">
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbyUyMHdvcmtpbmd8ZW58MHx8fHwxNzY4OTgxMTUzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Coworking space"
                    fill
                    className="object-cover"
                    data-ai-hint="coworking space"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent md:from-background md:via-background/90 md:to-transparent"></div>
            </div>
            <div className="relative container mx-auto px-4 py-16 md:py-24">
                <div className="max-w-lg text-center md:text-left">
                     <h2 className="text-3xl font-bold font-headline mb-4">{title}</h2>
                    <p className="text-muted-foreground mb-8">
                        {cities.join(" | ")} & More...
                    </p>
                    <Button variant="outline" size="lg">Enquire Now</Button>
                </div>
            </div>
        </section>
    );
}
