
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";

const testimonials = [
    {
        name: "Aarav Sharma",
        testimonial: "Working with Brigade Group was a seamless experience. Their professionalism and attention to detail are commendable. The quality of construction is top-notch.",
        image: "https://picsum.photos/seed/client1/100/100"
    },
    {
        name: "Priya Patel",
        testimonial: "From start to finish, the team was supportive and transparent. We are extremely happy with our new home. Highly recommend Brigade for their commitment to excellence.",
        image: "https://picsum.photos/seed/client2/100/100"
    }
];

export default function ClientTestimonials() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Client Testimonials</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index}>
                                <div className="flex flex-col items-center text-center gap-4 p-4">
                                    <div className="relative w-20 h-20 rounded-full overflow-hidden">
                                        <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                                    </div>
                                    <p className="italic text-muted-foreground">"{testimonial.testimonial}"</p>
                                    <p className="font-semibold">{testimonial.name}</p>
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
