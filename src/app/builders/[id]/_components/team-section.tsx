
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const teamMembers = [
    {
        name: "Irfan Razack",
        role: "Chairman & Managing Director",
        quote: "Our success lies in our unwavering commitment to quality and our ability to anticipate and exceed customer expectations. We don’t just build structures, we create experiences.",
        img: "https://img.freepik.com/free-photo/portrait-successful-man-having-business-meeting-talking_1150-26998.jpg",
        bio: "Irfan Razack is the visionary leader behind Prestige Group's success, driving the company's growth and diversification."
    },
     {
        name: "Jane Doe",
        role: "Chief Executive Officer",
        quote: "Innovation is at the heart of everything we do. We constantly strive to push the boundaries of design and construction to deliver exceptional value to our clients.",
        img: "https://img.freepik.com/free-photo/confident-business-woman-portrait-smiling-face_53876-137693.jpg",
        bio: "Jane Doe brings over 20 years of experience in the real estate industry, overseeing the company's day-to-day operations."
    },
    {
        name: "John Smith",
        role: "Chief Architect",
        bio: "John is the creative force behind our iconic designs, blending aesthetics with functionality.",
        img: "https://img.freepik.com/free-photo/handsome-bearded-guy-posing-against-white-wall_273609-20597.jpg",
        quote: null
    }
];

export default function TeamSection() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Meet the Team</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="p-6">
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {teamMembers.map((member, index) => (
                            <CarouselItem key={index}>
                                <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                                    <div className="relative w-32 h-32 rounded-lg overflow-hidden shrink-0">
                                        <Image src={member.img} alt={member.name} fill className="object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">{member.name}</h3>
                                        <p className="text-primary font-semibold">{member.role}</p>
                                        {member.quote && <p className="text-muted-foreground mt-2 italic">"{member.quote}"</p>}
                                        {member.bio && <p className="text-muted-foreground mt-2 text-sm">{member.bio}</p>}
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10" />
                    <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10" />
                </Carousel>
            </CardContent>
        </Card>
    );
}
