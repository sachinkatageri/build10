"use client";

import Header from "@/components/layout/header";
import Hero from "./_components/hero";
import CitySelector from "./_components/city-selector";
import SiteFooter from "@/app/property/[id]/_components/site-footer";
import { useIsMobile } from "@/hooks/use-mobile";
import Footer from "@/components/layout/footer";
import { useState } from "react";
import Amenities from "./_components/amenities";
import TopResidentialCities from "./_components/top-residential-cities";
import FindYourHome from "./_components/find-your-home";
import TopProjects from "./_components/top-projects";
import GetPerfectSpace from "./_components/get-perfect-space";
import TopProperties from "./_components/top-properties";
import WhatYouGet from "./_components/what-you-get";
import BuildersinfoAdvantages from "./_components/buildersinfo-advantages";

export default function ResidentialPage() {
    const isMobile = useIsMobile();
    const [selectedFilter, setSelectedFilter] = useState("rent");

    const filterTextMap: Record<string, string> = {
        "rent": "Property for Rent",
        "sale": "Property for Sale",
        "pg-hostel": "PG/Hostel",
        "flatmates": "Flatmates",
    };
    const selectedFilterText = filterTextMap[selectedFilter] || "Property";

    return (
        <div className="bg-background flex flex-col min-h-screen">
            <Header />
            <main className="pt-14 flex-grow">
                <Hero selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />
                <CitySelector />
                <Amenities />
                <TopResidentialCities title={`Top Cities for ${selectedFilterText} in India`} />
                <FindYourHome />
                <TopProjects />
                <GetPerfectSpace title={`Get the Perfect ${selectedFilterText} in your City`} />
                <TopProperties selectedFilter={selectedFilter} />
                <WhatYouGet />
                <BuildersinfoAdvantages />
            </main>
            {isMobile ? <Footer /> : <SiteFooter />}
        </div>
    )
}
