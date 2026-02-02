
import { BadgePercent, CheckCircle, MessageSquareQuote, Building, Users } from 'lucide-react';
import React from 'react';

const advantages = [
    {
        icon: (
            <div className="relative h-11 w-11">
                <Building className="h-9 w-9 text-foreground" />
                <CheckCircle className="absolute -bottom-1 -right-1 h-6 w-6 text-yellow-400 bg-amber-50 dark:bg-amber-900/20 rounded-full fill-yellow-400 text-background" />
            </div>
        ),
        title: "100,000+ Spaces",
        description: "Get access to 100,000+ spaces with easy availability and convenience anytime and anywhere. Space Search Made Simple with BuildersInfo"
    },
    {
        icon: <BadgePercent className="h-11 w-11 text-foreground" />,
        title: "Zero Brokerage",
        description: "BuildersInfo is India's fastest growing space discovery platform that doesn't charge any brokerage from the customers."
    },
    {
        icon: (
             <div className="relative h-11 w-11">
                <Users className="h-9 w-9 text-foreground" />
                <MessageSquareQuote className="absolute -bottom-1 -right-1 h-6 w-6 text-yellow-400 bg-amber-50 dark:bg-amber-900/20 rounded-full" />
            </div>
        ),
        title: "100% Offline Support",
        description: "We provide you 100% offline support from giving you the various space options, scheduling the site visit, booking the space to the after-sales support also."
    }
];

export default function BuildersinfoAdvantages() {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-8 md:p-12">
                    <div className="grid md:grid-cols-4 gap-12 items-center">
                        <div className="md:col-span-1">
                            <h2 className="text-3xl font-bold font-headline text-foreground">BuildersInfo Advantages</h2>
                        </div>
                        <div className="md:col-span-3 grid sm:grid-cols-3 gap-8">
                            {advantages.map((advantage, index) => (
                                <div key={index} className="space-y-4">
                                    <div className="h-11 w-11">
                                        {advantage.icon}
                                    </div>
                                    <h3 className="font-bold text-lg">{advantage.title}</h3>
                                    <p className="text-muted-foreground text-sm">{advantage.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
