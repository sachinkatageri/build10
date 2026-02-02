"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Builder } from "@/lib/builders";
import Image from "next/image";
import { ProjectCard } from "./project-card";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ArrowRight, ChevronDown, Mail, Phone, Video, BadgePercent, TrendingDown, ExternalLink, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const SayHiToRohit = () => (
    <Card className="h-full">
        <CardContent className="p-4 flex flex-col items-center justify-center gap-4 h-full">
            <div className="flex items-start gap-4 w-full">
                <div className="w-16 h-16 shrink-0 relative rounded-lg overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyMHx8cHJvZmlsZXxlbnwwfHx8fDE3NjkwMTkwNTV8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Rohit" fill className="object-cover" data-ai-hint="male agent" />
                </div>
                <div className="flex-1 text-left">
                    <p className="font-semibold">Say Hi To Rohit</p>
                    <p className="text-sm text-muted-foreground">+91 89*****896</p>
                    <Badge variant="outline" className="mt-1 font-medium text-green-600 border-green-400">Bhive Expert</Badge>
                </div>
                <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full bg-green-100 border-green-200 text-green-600 hover:bg-green-200">
                        <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full bg-green-100 border-green-200 text-green-600 hover:bg-green-200">
                        <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full bg-green-100 border-green-200 text-green-600 hover:bg-green-200">
                        <Image src="https://www.buildersinfo.in/property-details/whatsapp.png" alt="WhatsApp" width={16} height={16} />
                    </Button>
                </div>
            </div>
            <Button size="sm" className="w-full mt-auto">Contact Rohit</Button>
        </CardContent>
    </Card>
);

const InfoBoxes = () => (
    <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-lg border bg-primary/10 p-3">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center">
                <BadgePercent className="h-5 w-5 text-primary" />
            </div>
            <div>
                <p className="font-semibold text-sm">Zero Brokerage</p>
                <p className="text-xs text-muted-foreground">100% Service, 0% Brokerage</p>
            </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border bg-primary/10 p-3">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center">
                <TrendingDown className="h-5 w-5 text-primary" />
            </div>
            <div>
                <p className="font-semibold text-sm">Lowest Price Guaranteed</p>
                <p className="text-xs text-muted-foreground">Highly unlikely, but if you find a lower price anywhere, tell us and we will match it.</p>
            </div>
        </div>
    </div>
);


export default function BuilderCard({ builder, view }: { builder: Builder, view: 'list' | 'grid' }) {
    const [imgSrc, setImgSrc] = useState(builder.logoUrl);
    const emptyImage = "https://i.ibb.co/spX0JxWZ/Black-image.png";
    const [isReadMore, setIsReadMore] = useState(true);

    const description = `BHIVE Workspace, established in 2014, specializes in providing Zero CapEx, Enterprise Grade, Customized managed office spaces. With 26+ locations in Bangalore and an expansion to Mumbai, BHIVE'S flagship HSR campus is the largest in India, offering over 8,000 seats, while the BTM Layout workspace has a 5,000+ seating capacity. BHIVE offers cost-efficient, maintenance-free office solutions tailored to meet unique business needs. Their enterprise coworking spaces feature state-of-the-art furniture, high-speed internet, lounge areas, and essential amenities. Notable clients such as...`;
    
    const stats = [
        { label: "Projects", value: `${builder.totalProjects}+` },
        { label: "Cities", value: "12" },
        { label: "M Sq.Ft.", value: "1.8+" },
        { label: "Clients", value: "1000+" },
        { label: "Experience", value: `${builder.experience} Yrs` },
    ];

    if (view === 'grid') {
        return (
            <Link href={`/builders/${builder.id}`} className="block h-full">
                <div className="border rounded-lg p-4 flex gap-4 items-center h-full hover:shadow-lg transition-shadow bg-card">
                    <Image 
                      src={imgSrc} 
                      alt={`${builder.name} logo`} 
                      width={90} 
                      height={90} 
                      className="rounded-lg object-contain border p-1 bg-background shrink-0" 
                      onError={() => setImgSrc(emptyImage)}
                    />
                    <div className="flex-1 space-y-2 overflow-hidden">
                        <h2 className="text-lg font-bold">{builder.name}</h2>
                        <div className="flex items-center gap-1 flex-wrap">
                            <Button variant="outline" size="sm" className="text-xs h-6 px-2 border-red-500 text-red-500 bg-background"><ExternalLink className="h-3 w-3 mr-1" />Website</Button>
                            <Button variant="outline" size="sm" className="text-xs h-6 px-2 bg-background"><Video className="h-3 w-3 mr-1" /> Watch Video</Button>
                            <Button variant="outline" size="sm" className="text-xs h-6 px-2 bg-background"><FileText className="h-3 w-3 mr-1" />Brochure</Button>
                        </div>
                        <div className="flex items-center pt-2">
                            <ScrollArea className="w-full whitespace-nowrap">
                                <div className="flex items-center space-x-4">
                                    {stats.map((stat, index) => (
                                        <React.Fragment key={stat.label}>
                                            <div className="text-left">
                                                <p className="font-bold text-sm">{stat.value}</p>
                                                <p className="text-muted-foreground text-[10px]">{stat.label}</p>
                                            </div>
                                            {index < stats.length - 1 && <Separator orientation="vertical" className="h-6" />}
                                        </React.Fragment>
                                    ))}
                                </div>
                                <ScrollBar orientation="horizontal" className="invisible" />
                            </ScrollArea>
                        </div>
                    </div>
                </div>
            </Link>
        )
    }

    // List View
    return (
        <div className="border rounded-lg p-4 md:p-6 flex flex-col md:flex-row h-full gap-6 bg-muted/30">
            {/* Left Column */}
            <div className="md:w-2/5 md:pr-6 md:border-r flex flex-col">
                <div className="flex items-start gap-4">
                    <Link href={`/builders/${builder.id}`} className="shrink-0">
                        <Image 
                            src={imgSrc} 
                            alt={`${builder.name} logo`} 
                            width={90} 
                            height={90} 
                            className="rounded-lg object-contain border p-1 bg-background"
                            onError={() => setImgSrc(emptyImage)}
                        />
                    </Link>
                    <div className="flex-1 space-y-2 overflow-hidden">
                        <Link href={`/builders/${builder.id}`}>
                            <h2 className="text-lg font-bold hover:underline">{builder.name}</h2>
                        </Link>
                        <div className="flex items-center gap-1 flex-wrap">
                             <Button variant="outline" size="sm" className="text-xs h-6 px-2 border-red-500 text-red-500 bg-background"><ExternalLink className="h-3 w-3 mr-1" />Website</Button>
                             <Button variant="outline" size="sm" className="text-xs h-6 px-2 bg-background"><Video className="h-3 w-3 mr-1" /> Watch Video</Button>
                             <Button variant="outline" size="sm" className="text-xs h-6 px-2 bg-background"><FileText className="h-3 w-3 mr-1" />Brochure</Button>
                        </div>
                        <div className="flex items-center pt-2">
                            <ScrollArea className="w-full whitespace-nowrap">
                                <div className="flex items-center space-x-4">
                                    {stats.map((stat, index) => (
                                        <React.Fragment key={stat.label}>
                                            <div className="text-left">
                                                <p className="font-bold text-sm">{stat.value}</p>
                                                <p className="text-muted-foreground text-[10px]">{stat.label}</p>
                                            </div>
                                            {index < stats.length - 1 && <Separator orientation="vertical" className="h-6" />}
                                        </React.Fragment>
                                    ))}
                                </div>
                                <ScrollBar orientation="horizontal" className="invisible" />
                            </ScrollArea>
                        </div>
                    </div>
                </div>
                
                <div className="text-sm text-muted-foreground space-y-2 mt-4">
                     <p className={isReadMore ? "line-clamp-6" : ""}>{description}</p>
                     <button onClick={() => setIsReadMore(!isReadMore)} className="text-primary font-semibold">
                         {isReadMore ? "Read more" : "Read less"}
                     </button>
                </div>
                <div className="mt-auto pt-4">
                     <Button asChild variant="link" className="text-primary p-0 h-auto font-semibold">
                        <Link href={`/builders/${builder.id}`} className="flex items-center">
                            Interested in {builder.name}? Connect with us
                            <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Right Column */}
            <div className="md:w-3/5 flex flex-col">
                <Tabs defaultValue="upcoming" className="flex-grow flex flex-col h-full">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <TabsList className="p-0 h-auto bg-transparent border-b-2 rounded-none">
                            <TabsTrigger value="upcoming" className="text-xs rounded-none pb-1 data-[state=active]:shadow-none data-[state=active]:border-primary">New Launch ({builder.upcomingProjects.length})</TabsTrigger>
                            <TabsTrigger value="ongoing" className="text-xs rounded-none pb-1 data-[state=active]:shadow-none data-[state=active]:border-primary">Upcoming ({builder.ongoingProjects.length})</TabsTrigger>
                            <TabsTrigger value="completed" className="text-xs rounded-none pb-1 data-[state=active]:shadow-none data-[state=active]:border-primary">Ready to Move In ({builder.completedProjects.length})</TabsTrigger>
                        </TabsList>
                        <div className="flex items-center gap-2">
                            <Select><SelectTrigger className="text-xs h-8 focus:ring-0 w-full md:w-32"><SelectValue placeholder="By Price" /></SelectTrigger></Select>
                            <Select><SelectTrigger className="text-xs h-8 focus:ring-0 w-full md:w-32"><SelectValue placeholder="By Seats" /></SelectTrigger></Select>
                            <Select><SelectTrigger className="text-xs h-8 focus:ring-0 w-full md:w-32"><SelectValue placeholder="By Location" /></SelectTrigger></Select>
                        </div>
                    </div>

                    <div className="mt-4 flex-grow">
                        <TabsContent value="upcoming" className="mt-0 h-full">
                             <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                                {builder.upcomingProjects.slice(0, 8).map(project => (
                                    <ProjectCard key={project.id} project={project} view="list" />
                                ))}
                                {builder.upcomingProjects.length > 8 &&
                                    <Link href={`/builders/${builder.id}`} className="flex items-center justify-center rounded-lg border bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200">
                                        <div className="text-center">
                                            <p className="font-bold text-lg">View All</p>
                                        </div>
                                    </Link>
                                }
                            </div>
                        </TabsContent>
                        <TabsContent value="ongoing" className="mt-0 h-full">
                             <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                                {builder.ongoingProjects.slice(0, 8).map(project => (
                                    <ProjectCard key={project.id} project={project} view="list" />
                                ))}
                                {builder.ongoingProjects.length > 8 &&
                                    <Link href={`/builders/${builder.id}`} className="flex items-center justify-center rounded-lg border bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200">
                                        <div className="text-center">
                                            <p className="font-bold text-lg">View All</p>
                                        </div>
                                    </Link>
                                }
                            </div>
                        </TabsContent>
                        <TabsContent value="completed" className="mt-0 h-full">
                             <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                                {builder.completedProjects.slice(0, 8).map(project => (
                                    <ProjectCard key={project.id} project={project} view="list" />
                                ))}
                                {builder.completedProjects.length > 8 &&
                                    <Link href={`/builders/${builder.id}`} className="flex items-center justify-center rounded-lg border bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200">
                                        <div className="text-center">
                                            <p className="font-bold text-lg">View All</p>
                                        </div>
                                    </Link>
                                }
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>
                <div className="mt-auto pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <SayHiToRohit />
                    <InfoBoxes />
                </div>
            </div>
        </div>
    )

    
}
