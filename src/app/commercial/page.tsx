
"use client";

import Header from "@/components/layout/header";
import Hero from "./_components/hero";
import CitySelector from "./_components/city-selector";
import CommercialFooter from "./_components/footer";
import { useIsMobile } from "@/hooks/use-mobile";
import Footer from "@/components/layout/footer";
import Amenities from "./_components/amenities";
import TopCoworkingCities from "./_components/top-coworking-cities";
import FindOfficeSpace from "./_components/find-office-space";
import TopSpaces from "./_components/top-spaces";
import GetPerfectSpace from "./_components/get-perfect-space";
import CoFyndAdvantages from "./_components/cofynd-advantages";
import { useState } from "react";
import TopManagedSpaces from "./_components/top-managed-spaces";
import WhatYouGet from "./_components/what-you-get";

export default function CommercialPage() {
    const isMobile = useIsMobile();
    const [selectedFilter, setSelectedFilter] = useState("managed-space");

    const filterTextMap: Record<string, string> = {
        "managed-space": "Managed Space",
        "unmanaged-space": "Unmanaged Space",
        "coworking-dedicated": "Dedicated Coworking Space",
        "coworking-shared": "Shared Coworking Space",
        "price-per-desk": "Space",
        "price-per-sqft": "Space",
        "no-of-seats": "Space",
    };
    const selectedFilterText = filterTextMap[selectedFilter] || "Space";
    
    return (
        <div className="bg-background flex flex-col min-h-screen">
            <Header />
            <main className="pt-14 flex-grow">
                <Hero 
                    selectedFilter={selectedFilter}
                    onFilterChange={setSelectedFilter}
                />
                <CitySelector />
                <Amenities />
                <TopCoworkingCities title={`Top Cities for ${selectedFilterText} in India`} />
                <FindOfficeSpace />
                <TopManagedSpaces />
                <GetPerfectSpace title={`Get the Perfect ${selectedFilterText} in your City`} />
                <TopSpaces selectedFilter={selectedFilter} />
                <WhatYouGet />
                <CoFyndAdvantages />
            </main>
            {isMobile ? <Footer /> : <CommercialFooter />}
        </div>
    )
}
