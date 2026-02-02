
export type Project = {
    id: string;
    name: string;
    location: string;
    price: string;
    imageUrl: string;
    imageHint: string;
};

export type Builder = {
    id: string;
    name: string;
    location: string;
    logoUrl: string;
    totalProjects: number;
    experience: number; // in years
    completedProjects: Project[];
    ongoingProjects: Project[];
    upcomingProjects: Project[];
};

export const builders: Builder[] = [
    {
        id: 'brigade-group',
        name: 'Brigade Group',
        location: 'Bangalore',
        logoUrl: 'https://calista.brigade-group.org/wp-content/uploads/2024/07/cropped-download__2_-removebg-preview-2.png',
        totalProjects: 220,
        experience: 33,
        completedProjects: [
            { id: 'p1', name: 'Brigade Greenbrook', location: 'Devanahalli, Bangalore', price: '₹ 1.44 Cr to 2.30 Cr', imageUrl: 'https://picsum.photos/seed/p1/400/300', imageHint: 'modern apartment' },
            { id: 'p2', name: 'Brigade Autumn Leaves', location: 'Devanahalli, Bangalore', price: '₹ 1.28 Cr to 2.28 Cr', imageUrl: 'https://picsum.photos/seed/p2/400/300', imageHint: 'luxury residence' },
            { id: 'p3', name: 'Brigade Lakeside Habitat', location: 'Varthur, Bangalore', price: '₹ 80 L - 1.5 Cr', imageUrl: 'https://picsum.photos/seed/p3/400/300', imageHint: 'villa exterior' },
            { id: 'p4', name: 'Brigade Exotica', location: 'Old Madras Road, Bangalore', price: '₹ 3.5 Cr onwards', imageUrl: 'https://picsum.photos/seed/p4/400/300', imageHint: 'skyscraper apartment' },
            { id: 'p5', name: 'Brigade Millenium', location: 'JP Nagar, Bangalore', price: '₹ 1.5 Cr onwards', imageUrl: 'https://picsum.photos/seed/p5/400/300', imageHint: 'urban living' },
            { id: 'p6', name: 'Brigade Gateway', location: 'Rajajinagar, Bangalore', price: '₹ 2.5 Cr onwards', imageUrl: 'https://picsum.photos/seed/p6/400/300', imageHint: 'integrated enclave' },
            { id: 'p7', name: 'Brigade Metropolis', location: 'Whitefield, Bangalore', price: '₹ 1.8 Cr onwards', imageUrl: 'https://picsum.photos/seed/p7/400/300', imageHint: 'community living' },
            { id: 'p8', name: 'Brigade Crescent', location: 'Benson Town, Bangalore', price: '₹ 2.2 Cr onwards', imageUrl: 'https://picsum.photos/seed/p8/400/300', imageHint: 'classic apartment' },
            { id: 'p9', name: 'Brigade Golden Triangle', location: 'Old Madras Road, Bangalore', price: '₹ 90 L onwards', imageUrl: 'https://picsum.photos/seed/p9/400/300', imageHint: 'lifestyle habitat' },
        ],
        ongoingProjects: [
             { id: 'on-p1', name: 'Brigade Utopia', location: 'Varthur, Bangalore', price: '₹ 45 L - 1.2 Cr', imageUrl: `https://picsum.photos/seed/on-p1/400/300`, imageHint: 'construction site' },
             { id: 'on-p2', name: 'Brigade EL Dorado', location: 'Bagalur', price: '₹ 39 L onwards', imageUrl: 'https://picsum.photos/seed/on-p2/400/300', imageHint: 'under construction' },
             { id: 'on-p3', name: 'Brigade Orchards', location: 'Devanahalli', price: '₹ 35 L onwards', imageUrl: 'https://picsum.photos/seed/on-p3/400/300', imageHint: 'construction progress' },
             { id: 'on-p4', name: 'Brigade Komarla Heights', location: 'Padmanabhanagar', price: '₹ 70 L onwards', imageUrl: 'https://picsum.photos/seed/on-p4/400/300', imageHint: 'new development' },
             { id: 'on-p5', name: 'Brigade Calista', location: 'Budigere Cross', price: '₹ 45 L onwards', imageUrl: 'https://picsum.photos/seed/on-p5/400/300', imageHint: 'future home' },
             { id: 'on-p6', name: 'Brigade Nanda Heights', location: 'Padmanabhanagar', price: '₹ 90 L onwards', imageUrl: 'https://picsum.photos/seed/on-p6/400/300', imageHint: 'building project' },
             { id: 'on-p7', name: 'Brigade Gem', location: 'Sarjapur Road', price: '₹ 65 L onwards', imageUrl: 'https://picsum.photos/seed/on-p7/400/300', imageHint: 'work in progress' },
             { id: 'on-p8', name: 'Brigade Cornerstone Utopia', location: 'Varthur', price: '₹ 40 L onwards', imageUrl: 'https://picsum.photos/seed/on-p8/400/300', imageHint: 'developing community' },
             { id: 'on-p9', name: 'Brigade Meridian', location: 'Koramangala', price: '₹ 1.5 Cr onwards', imageUrl: 'https://picsum.photos/seed/on-p9/400/300', imageHint: 'site work' },
        ],
        upcomingProjects: [
             { id: 'up-p1', name: 'Brigade Horizon', location: 'Mysore Road, Bangalore', price: 'Coming Soon', imageUrl: `https://picsum.photos/seed/up-p1/400/300`, imageHint: 'architectural plan' },
             { id: 'up-p2', name: 'Brigade El Dorado', location: 'Devanahalli, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p2/400/300', imageHint: 'modern living' },
             { id: 'up-p3', name: 'Brigade Cornerstone Utopia', location: 'Varthur, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p3/400/300', imageHint: 'urban lifestyle' },
             { id: 'up-p4', name: 'Brigade Orchards', location: 'Devanahalli, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p4/400/300', imageHint: 'green living' },
             { id: 'up-p5', name: 'Brigade Caladium', location: 'Hebbal, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p5/400/300', imageHint: 'luxury living' },
             { id: 'up-p6', name: 'Brigade Atmosphere', location: 'Devanahalli, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p6/400/300', imageHint: 'serene residence' },
             { id: 'up-p7', name: 'Brigade Komarla Heights', location: 'Padmanabhanagar, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p7/400/300', imageHint: 'city view' },
             { id: 'up-p8', name: 'Brigade Tech Gardens', location: 'Brookefield, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p8/400/300', imageHint: 'office space' },
             { id: 'up-p9', name: 'Brigade Woods', location: 'Whitefield, Bangalore', price: 'Coming Soon', imageUrl: 'https://picsum.photos/seed/up-p9/400/300', imageHint: 'nature home' },
        ],
    },
    ...Array.from({ length: 9 }, (_, i) => ({
        id: `builder-${10 - i}`,
        name: `Builder Name ${10 - i}`,
        location: 'Bangalore',
        logoUrl: `https://i.ibb.co/dMYW960/builder-logo.png`,
        totalProjects: 20 + i * 5,
        experience: 10 + i,
        completedProjects: [
            { id: `b${10 - i}-p1`, name: `Project Alpha ${10 - i}`, location: 'HSR Layout, Bangalore', price: '₹ 1.0 Cr - 1.5 Cr', imageUrl: `https://picsum.photos/seed/b${10 - i}-p1/400/300`, imageHint: 'modern building' },
            { id: `b${10 - i}-p2`, name: `Project Beta ${10 - i}`, location: 'Sarjapur, Bangalore', price: '₹ 80 L - 1.2 Cr', imageUrl: `https://picsum.photos/seed/b${10 - i}-p2/400/300`, imageHint: 'apartment exterior' },
             { id: `b${10 - i}-p3`, name: `Project Gamma ${10 - i}`, location: 'Indiranagar, Bangalore', price: '₹ 1.2 Cr - 2.0 Cr', imageUrl: `https://picsum.photos/seed/b${10-i}-p3/400/300`, imageHint: 'modern home' },
        ],
        ongoingProjects: [
            { id: `b${10 - i}-p-on1`, name: `Ongoing Project 1`, location: 'Marathahalli', price: 'Contact for price', imageUrl: `https://picsum.photos/seed/b${10 - i}-pon1/400/300`, imageHint: 'construction site' },
        ],
        upcomingProjects: [
             { id: `b${10 - i}-p-up1`, name: `Upcoming Project 1`, location: 'Electronic City', price: 'TBD', imageUrl: `https://picsum.photos/seed/b${10 - i}-pup1/400/300`, imageHint: 'architectural plan' },
        ],
    }))
];
