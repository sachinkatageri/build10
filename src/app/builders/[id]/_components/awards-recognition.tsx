
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const awards = [
    {
        title: "Best Developer Award 2023",
        issuer: "CREDAI",
        image: "https://img.freepik.com/free-vector/gradient-quill-pen-design-template_23-2149837873.jpg",
        hint: "award trophy"
    },
    {
        title: "Customer Satisfaction Award",
        issuer: "Real Estate Summit",
        image: "https://img.freepik.com/free-vector/golden-logo-template_23-2149332386.jpg",
        hint: "star award"
    }
];

export default function AwardsRecognition() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Awards & Recognition</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
                <ul className="space-y-4">
                    {awards.map((award, index) => (
                        <li key={index} className="flex items-center gap-4">
                            <div className="relative h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
                                <Image src={award.image} alt={award.title} fill className="object-cover" data-ai-hint={award.hint} />
                            </div>
                            <div>
                                <p className="font-semibold">{award.title}</p>
                                <p className="text-sm text-muted-foreground">{award.issuer}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
