
"use client";

import Header from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { builders } from "@/lib/builders";
import { ChevronDown, ListFilter, LayoutGrid, LayoutList, ChevronRight, PlusCircle } from "lucide-react";
import BuilderCard from "./_components/builder-card";
import Footer from "@/components/layout/footer";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import CoverSection from "./_components/cover-section";

export default function BuildersPage() {
    const [view, setView] = useState<'list' | 'grid'>('list');
    const [location, setLocation] = useState('Bangalore');
    const isMobile = useIsMobile();

    const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad'];

    if (isMobile) {
        return (
            <div className="flex flex-col min-h-screen">
                <Header />
                <CoverSection location={location} onLocationChange={setLocation} />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
                     <div className="flex justify-between items-center mb-6 gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="flex-1 text-xs md:text-sm">
                                    Sort by: Popularity
                                    <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>Popularity</DropdownMenuItem>
                                <DropdownMenuItem>Experience</DropdownMenuItem>
                                <DropdownMenuItem>Total Projects</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <p className="text-xs text-muted-foreground">{builders.length} results</p>
                    </div>


                    <div className="grid grid-cols-1 gap-4">
                        {builders.map(builder => (
                            <BuilderCard key={builder.id} builder={builder} view="grid" />
                        ))}
                    </div>
                </main>
                <Footer />
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <CoverSection location={location} onLocationChange={setLocation} />
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">{builders.length} results found</p>
                    </div>
                    <div className="flex w-full md:w-auto items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="flex-1 md:flex-initial">
                                    Sort by: Property
                                    <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>Property</DropdownMenuItem>
                                <DropdownMenuItem>Experience</DropdownMenuItem>
                                <DropdownMenuItem>Total Projects</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/builders/new">
                                <PlusCircle className="h-4 w-4" />
                            </Link>
                        </Button>
                         <div className="hidden md:flex items-center bg-muted rounded-lg p-1 ml-auto md:ml-0">
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className={cn("h-8 w-8", view === 'list' && "bg-background shadow-sm")} onClick={() => setView('list')}>
                                            <LayoutList className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>List View</p>
                                    </TooltipContent>
                                </Tooltip>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className={cn("h-8 w-8", view === 'grid' && "bg-background shadow-sm")} onClick={() => setView('grid')}>
                                            <LayoutGrid className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Grid View</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    </div>
                </div>

                <div className={cn(
                    view === 'list' 
                        ? "space-y-6" 
                        : "grid grid-cols-1 md:grid-cols-2 gap-6"
                )}>
                    {builders.map(builder => (
                        <BuilderCard key={builder.id} builder={builder} view={view} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}
