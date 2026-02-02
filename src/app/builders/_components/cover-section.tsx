
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Building, Crown, Droplet, Search, Wallet, Building2, Home as HomeIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";


const filterTabs = [
    { label: "Service Provider", value: "service-provider", icon: <Crown className="h-4 w-4" /> },
    { label: "Builders", value: "builders", icon: <Building className="h-4 w-4" /> },
    { label: "Interior Designer", value: "interior-designer", icon: <Droplet className="h-4 w-4" /> },
]

export default function CoverSection({ location, onLocationChange }: { location: string; onLocationChange: (loc: string) => void; }) {
    const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad'];

    return (
        <section className="relative h-auto md:h-[500px] flex items-center justify-center text-white py-16 md:py-0">
            <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyZWFsJTIwZXN0YXRlfGVufDB8fHx8MTc2OTQxNTg4Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="City skyline"
                fill
                className="object-cover"
                data-ai-hint="city skyline"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="text-left mb-6">
                            <p className="text-lg md:text-xl font-semibold">{location}</p>
                            <h1 className="text-4xl md:text-5xl font-bold font-headline">Real Estate, Simplified</h1>
                        </div>

                        <div className="bg-gray-900/30 backdrop-blur-md rounded-lg p-3 space-y-2 max-w-4xl">
                            <Select value={location} onValueChange={onLocationChange}>
                                <SelectTrigger className="text-gray-800 focus:ring-0 h-11 bg-white border-0 w-[160px] rounded-md font-medium">
                                    <SelectValue placeholder="Select City" />
                                </SelectTrigger>
                                <SelectContent>
                                    {locations.map(loc => (
                                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            
                            <Tabs defaultValue="builders" className="w-full">
                                <TabsList className="w-full md:w-[70%] bg-gray-800/60 p-0 h-11 rounded-md">
                                    {filterTabs.map(tab => (
                                        <TabsTrigger key={tab.value} value={tab.value} className="text-white/70 data-[state=active]:bg-gray-700 data-[state=active]:text-white h-full rounded-md text-xs md:text-sm gap-1.5 font-medium flex-1">
                                            {tab.icon}
                                            <span>{tab.label}</span>
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </Tabs>

                            <div className="flex items-center bg-gray-800/60 rounded-md pr-1 max-w-[700px]">
                                <Input 
                                    placeholder="Search By - location / Provider name" 
                                    className="text-white bg-transparent border-0 focus-visible:ring-0 h-11 placeholder:text-gray-400 text-sm" 
                                />
                                <Button className="bg-gray-700 text-white hover:bg-gray-600 shrink-0 m-1 h-9 rounded-md">
                                    Search
                                </Button>
                            </div>
                            
                            <div className="flex flex-col md:flex-row gap-2">
                                 <Select>
                                    <SelectTrigger className="bg-gray-800/60 border-0 text-white h-9 text-xs rounded-md w-full md:w-[160px]">
                                        <Wallet className="h-4 w-4 mr-1"/>
                                        <SelectValue placeholder="Budget" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="<5L">Up to 5 Lakhs</SelectItem>
                                        <SelectItem value="5-10L">5-10 Lakhs</SelectItem>
                                    </SelectContent>
                                </Select>
                                 <Select>
                                    <SelectTrigger className="bg-gray-800/60 border-0 text-white h-9 text-xs rounded-md w-full md:w-[160px]">
                                        <Building2 className="h-4 w-4 mr-1"/>
                                        <SelectValue placeholder="Property Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="office-space">Office Space</SelectItem>
                                        <SelectItem value="warehouse">Warehouse</SelectItem>
                                    </SelectContent>
                                </Select>
                                 <Select>
                                    <SelectTrigger className="bg-gray-800/60 border-0 text-white h-9 text-xs rounded-md w-full md:w-[160px]">
                                        <HomeIcon className="h-4 w-4 mr-1"/>
                                        <SelectValue placeholder="Possession" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ready-to-move">Ready to Move</SelectItem>
                                        <SelectItem value="under-construction">Under Construction</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    
                    <div className="hidden md:grid grid-cols-6 gap-0 self-center justify-items-center">
                        {Array.from({ length: 6 }).map((_, index) => (
                             <div key={index} className="relative h-20 w-20 rounded-md overflow-hidden">
                                <Image src="https://i.ibb.co/7d6H80Hw/Black-image.png" alt={`placeholder ${index + 1}`} fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
