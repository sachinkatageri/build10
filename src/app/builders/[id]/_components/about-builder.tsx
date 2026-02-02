
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function AboutBuilder() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>About the Builder</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6 text-muted-foreground space-y-4 text-sm md:text-base">
                <p><strong>Short Description:</strong> Prestige Group is one of India's leading real estate developers, renowned for creating world-class residential, commercial, retail, and hospitality spaces that redefine urban living.</p>
                
                <p><strong>Detailed Description:</strong> Since its foundation in 1986, Prestige Group has consistently delivered iconic projects that blend innovation with quality. With a strong presence across South India, the company has developed over 280 projects covering more than 150 million square feet. From luxury apartments and villas to sprawling tech parks and retail hubs, Prestige continues to shape skylines and enhance the quality of life for thousands.</p>
                
                <div>
                    <h4 className="font-semibold text-foreground mb-2">Key Differentiators / USPs</h4>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Focus on quality and architectural excellence.</li>
                        <li>Customer-centric approach with a commitment to transparency.</li>
                        <li>Innovative designs that are both functional and sustainable.</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
