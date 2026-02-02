"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import { Project } from "@/lib/builders";
import { AreaChart, Building, CalendarDays, Star, PlayCircle, Download, Camera } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerDescription, DrawerFooter, DrawerClose } from '@/components/ui/drawer';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

const ProjectImageGallery = () => {
    const propertyImageGallery = [
        { id: "gallery-1", description: "Modern building exterior", imageUrl: "https://picsum.photos/seed/featured-1/800/600", imageHint: "modern building" },
        { id: "gallery-2", description: "Living room interior", imageUrl: "https://picsum.photos/seed/featured-2/800/600", imageHint: "living room" },
        { id: "gallery-3", description: "Lobby area", imageUrl: "https://picsum.photos/seed/featured-3/800/600", imageHint: "lobby interior" },
        { id: "gallery-4", description: "Swimming pool", imageUrl: "https://picsum.photos/seed/featured-4/800/600", imageHint: "swimming pool" },
        { id: "gallery-5", description: "Gym", imageUrl: "https://picsum.photos/seed/featured-5/800/600", imageHint: "gym" },
        { id: "gallery-6", description: "Clubhouse", imageUrl: "https://picsum.photos/seed/featured-6/800/600", imageHint: "clubhouse" },
    ];

    const isMobile = useIsMobile();
    const totalImages = propertyImageGallery.length;
    const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
    const [isBrochureDialogOpen, setIsBrochureDialogOpen] = useState(false);

    if (isMobile === undefined) {
        return <div className="relative aspect-video w-full animate-pulse bg-muted rounded-lg" />;
    }

    if (isMobile) {
        return (
            <div className="space-y-2">
                <Carousel>
                    <CarouselContent>
                        {propertyImageGallery.slice(0, 5).map(image => (
                            <CarouselItem key={image.id}>
                                <div className="aspect-[16/9] relative rounded-lg overflow-hidden">
                                    <Image src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                    <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
                </Carousel>
                <div className="grid grid-cols-3 gap-2">
                    <Drawer>
                        <DrawerTrigger asChild>
                            <Button variant="outline" size="sm" className="h-auto p-2 text-xs">
                                <Camera className="mr-1.5 h-4 w-4" />
                                All Photos
                            </Button>
                        </DrawerTrigger>
                        <DrawerContent className="h-[90vh]">
                            <DrawerHeader><DrawerTitle>All Photos</DrawerTitle></DrawerHeader>
                            <ScrollArea className="flex-1">
                                <div className="grid grid-cols-2 gap-2 p-4">
                                    {propertyImageGallery.map(image => (
                                        <div key={image.id} className="aspect-square relative rounded-lg overflow-hidden">
                                            <Image src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} />
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </DrawerContent>
                    </Drawer>
                    
                    <Drawer>
                        <DrawerTrigger asChild>
                            <Button variant="outline" size="sm" className="h-auto p-2 text-xs">
                                <PlayCircle className="mr-1.5 h-4 w-4" />
                                Video
                            </Button>
                        </DrawerTrigger>
                        <DrawerContent>
                            <DrawerHeader><DrawerTitle>Property Video</DrawerTitle></DrawerHeader>
                            <div className="p-4">
                                <div className="aspect-video w-full rounded-lg overflow-hidden">
                                    <iframe className="w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                                </div>
                            </div>
                        </DrawerContent>
                    </Drawer>

                    <Drawer open={isBrochureDialogOpen} onOpenChange={setIsBrochureDialogOpen}>
                        <DrawerTrigger asChild>
                            <Button variant="outline" size="sm" className="h-auto p-2 text-xs">
                                <Download className="mr-1.5 h-4 w-4" />
                                Brochure
                            </Button>
                        </DrawerTrigger>
                        <DrawerContent>
                            <DrawerHeader className="text-left">
                                <DrawerTitle>Download Brochure</DrawerTitle>
                                <DrawerDescription>Do you want to download the property brochure?</DrawerDescription>
                            </DrawerHeader>
                            <DrawerFooter>
                                <Button asChild onClick={() => setIsBrochureDialogOpen(false)}>
                                    <a href="/sample.pdf" download="brochure.pdf">Download</a>
                                </Button>
                                <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
                            </DrawerFooter>
                        </DrawerContent>
                    </Drawer>
                </div>
            </div>
        );
    }
    
    const mainImage = propertyImageGallery.length > 0 ? propertyImageGallery[0] : null;
    const sideImage1 = propertyImageGallery.length > 1 ? propertyImageGallery[1] : null;
    const videoThumbnail = propertyImageGallery.length > 2 ? propertyImageGallery[2] : null;
    const bottomThumbnails = propertyImageGallery.slice(3);

    return (
        <div className="space-y-2">
            <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-2 md:h-[350px]">
                <div className="relative md:col-span-2 md:row-span-2 rounded-lg overflow-hidden group cursor-pointer aspect-[4/3] md:aspect-auto">
                    {mainImage && ( <Image src={mainImage.imageUrl} alt={mainImage.description} fill className="object-cover" data-ai-hint={mainImage.imageHint} priority /> )}
                </div>
                <div className="relative md:col-span-1 md:row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-[4/3] md:aspect-auto">
                    {sideImage1 && (
                        <>
                            <Image src={sideImage1.imageUrl} alt={sideImage1.description} fill className="object-cover" data-ai-hint={sideImage1.imageHint} />
                            <div className="absolute top-2 right-2">
                                <AlertDialog open={isBrochureDialogOpen} onOpenChange={setIsBrochureDialogOpen}>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="secondary" size="sm" className="h-auto px-2 py-1 text-xs bg-black/50 text-white hover:bg-black/70">
                                            <Download className="h-3 w-3 mr-1" /> PDF FILE
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Download Brochure</AlertDialogTitle>
                                            <AlertDialogDescription>Do you want to download the property brochure?</AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction asChild><a href="/sample.pdf" download="brochure.pdf">Download</a></AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </>
                    )}
                </div>
                <Dialog open={isVideoDialogOpen} onOpenChange={setIsVideoDialogOpen}>
                    <DialogTrigger asChild>
                        <div className="relative md:col-span-1 md:row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-[4/3] md:aspect-auto">
                            {videoThumbnail && (
                                <>
                                    <Image src={videoThumbnail.imageUrl} alt={videoThumbnail.description} fill className="object-cover" data-ai-hint={videoThumbnail.imageHint} />
                                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                                        <PlayCircle className="h-12 w-12 text-white/80" />
                                        <Button variant="link" className="text-white text-xs mt-2">WATCH VIDEO</Button>
                                    </div>
                                </>
                            )}
                        </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl p-0">
                        <DialogHeader className="sr-only"><DialogTitle>Property Video</DialogTitle></DialogHeader>
                        <div className="aspect-video">
                            <iframe className="w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="relative">
                <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex gap-2 pb-2">
                        {bottomThumbnails.map((image, index) => (
                            <div key={image.id} className="relative h-20 w-28 rounded-md overflow-hidden shrink-0 cursor-pointer group">
                                <Image src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} />
                               {index === bottomThumbnails.length - 1 ? (
                                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white text-center p-1">
                                        <Camera className="h-6 w-6 mb-1" />
                                        <p className="text-xs font-semibold leading-tight">Show all {totalImages} photos</p>
                                    </div>
                                ) : (
                                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                                )}
                            </div>
                        ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>
            </div>
        </div>
    );
}

export default function FeaturedProjectCard({ project }: { project: Project }) {

    return (
        <Card>
            <CardContent className="p-6">
                <ProjectImageGallery />

                <div className="mt-4">
                    <h2 className="text-xl font-bold">The Prestige City Hyderabad</h2>
                    <p className="text-sm text-muted-foreground">Budvel, Hyderabad</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Building className="h-5 w-5 text-primary" />
                        <div>
                            <p className="text-muted-foreground">Project Units</p>
                            <p className="font-semibold">405</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <AreaChart className="h-5 w-5 text-primary" />
                        <div>
                            <p className="text-muted-foreground">Project Size</p>
                            <p className="font-semibold">4 Acre</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                         <CalendarDays className="h-5 w-5 text-primary" />
                        <div>
                            <p className="text-muted-foreground">Launch Date</p>
                            <p className="font-semibold">Aug 2024</p>
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                    <Badge variant="outline">2BHK</Badge>
                    <Badge variant="outline">3BHK</Badge>
                    <Badge variant="outline">4BHK</Badge>
                </div>

                <Card className="mt-4 bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800/50">
                    <CardContent className="p-3">
                        <div className="flex justify-between items-center text-sm mb-2">
                            <p className="font-semibold text-yellow-800 dark:text-yellow-200">Deal Bar</p>
                            <Link href="#" className="text-primary font-semibold">›</Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="text-xs text-muted-foreground whitespace-nowrap">42 Closes Deals</p>
                            <Progress value={75} className="h-2" />
                            <p className="text-xs text-muted-foreground whitespace-nowrap">132 In Progress</p>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-3 gap-4 mt-4 text-sm text-center">
                    <div>
                        <p className="text-muted-foreground">Possession</p>
                        <p className="font-semibold">Sep 2028</p>
                    </div>
                     <div>
                        <p className="text-muted-foreground">Plot</p>
                        <p className="font-semibold">1,200 - 3,000 sqft</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Propscore</p>
                        <div className="flex items-center justify-center gap-0.5">
                            {[...Array(4)].map((_, i) => <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
                            <Star className="h-4 w-4 text-muted-foreground" />
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                        <p className="text-muted-foreground">Total Range</p>
                        <p className="text-2xl font-bold text-primary">₹1.16 Cr - ₹2.91 Cr</p>
                    </div>
                    <Button size="lg" className="w-full sm:w-auto">Contact Builder</Button>
                </div>

            </CardContent>
        </Card>
    );
}
