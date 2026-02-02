"use client";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { UploadCloud, X, BadgeInfo, Building, BarChart, Users, Megaphone, BadgeCheck, MapPin, Settings, Link2, Facebook, Linkedin, Instagram, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";


const FormSection = ({ id, title, description, children }: { id: string, title: string, description?: string, children: React.ReactNode }) => (
    <Card id={id}>
        <CardHeader>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {children}
            </div>
        </CardContent>
    </Card>
);

const FormField = ({ label, children, className }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={cn("space-y-2", className)}>
        <Label>{label}</Label>
        {children}
    </div>
);

const FileUpload = ({ label, aspect }: { label: string, aspect?: 'square' | 'video' }) => (
    <div className="flex items-center justify-center w-full">
        <label htmlFor="dropzone-file" className={cn(
            "flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80",
            aspect === 'video' ? 'aspect-video h-auto' : 'aspect-square h-32'
        )}>
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-muted-foreground">{label}</p>
            </div>
            <input id="dropzone-file" type="file" className="hidden" />
        </label>
    </div>
);

const QuickLink = ({ href, icon, children }: { href: string, icon: React.ReactNode, children: React.ReactNode }) => {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const headerHeight = 56; // h-14
            const additionalOffset = 24; // extra space
            const offset = headerHeight + additionalOffset;
            
            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;
    
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };
    
    return (
        <a href={href} onClick={handleScroll} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted text-muted-foreground font-medium">
            {icon}
            <span>{children}</span>
        </a>
    );
};

export default function NewBuilderPage() {
    const router = useRouter();

    const [awards, setAwards] = useState([{ title: '', organisation: '', image: '' }]);
    const [testimonials, setTestimonials] = useState([{ name: '', testimonial: '', image: '' }]);
    const [keyPeople, setKeyPeople] = useState([{ name: '', designation: '', bio: '', image: '' }]);
    const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);

    const handleAddAward = () => setAwards([...awards, { title: '', organisation: '', image: '' }]);
    const handleRemoveAward = (index: number) => setAwards(awards.filter((_, i) => i !== index));
    const handleAwardChange = (index: number, field: 'title' | 'organisation', value: string) => {
        const newAwards = [...awards];
        newAwards[index][field] = value;
        setAwards(newAwards);
    };

    const handleAddTestimonial = () => setTestimonials([...testimonials, { name: '', testimonial: '', image: '' }]);
    const handleRemoveTestimonial = (index: number) => setTestimonials(testimonials.filter((_, i) => i !== index));
    const handleTestimonialChange = (index: number, field: 'name' | 'testimonial', value: string) => {
        const newTestimonials = [...testimonials];
        newTestimonials[index][field] = value;
        setTestimonials(newTestimonials);
    };

    const handleAddPerson = () => setKeyPeople([...keyPeople, { name: '', designation: '', bio: '', image: '' }]);
    const handleRemovePerson = (index: number) => setKeyPeople(keyPeople.filter((_, i) => i !== index));
    const handlePersonChange = (index: number, field: 'name' | 'designation' | 'bio', value: string) => {
        const newPeople = [...keyPeople];
        newPeople[index][field] = value;
        setKeyPeople(newPeople);
    };
    
    const handleAddFaq = () => setFaqs([...faqs, { question: '', answer: '' }]);
    const handleRemoveFaq = (index: number) => setFaqs(faqs.filter((_, i) => i !== index));
    const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
        const newFaqs = [...faqs];
        newFaqs[index][field] = value;
        setFaqs(newFaqs);
    };

    const formSections = [
        { id: "overview", title: "Company Overview", icon: <BadgeInfo className="h-5 w-5" /> },
        { id: "description", title: "Company Description", icon: <Building className="h-5 w-5" /> },
        { id: "social", title: "Social Media & Website", icon: <BarChart className="h-5 w-5" /> },
        { id: "basic-details", title: "Basic Details", icon: <MapPin className="h-5 w-5" /> },
        { id: "specialties", title: "Specialties", icon: <Settings className="h-5 w-5" /> },
        { id: "availability", title: "Availability Status", icon: <BadgeCheck className="h-5 w-5" /> },
        { id: "director", title: "Director/Chairman Information", icon: <Users className="h-5 w-5" /> },
        { id: "key-people", title: "Key People", icon: <Users className="h-5 w-5" /> },
        { id: "relationship-manager", title: "Relationship Manager", icon: <Users className="h-5 w-5" /> },
        { id: "awards", title: "Awards & Recognition", icon: <Megaphone className="h-5 w-5" /> },
        { id: "testimonials", title: "Client Testimonials", icon: <Megaphone className="h-5 w-5" /> },
        { id: "faq", title: "Frequently Asked Questions", icon: <Megaphone className="h-5 w-5" /> },
        { id: "seo", title: "SEO Settings", icon: <Settings className="h-5 w-5" /> },
    ];

    return (
        <>
            <Header />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
                 <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold font-headline">Add New Builder</h1>
                    <p className="mt-2 text-muted-foreground">Fill in the details below to list a new builder on the platform.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <aside className="hidden lg:block lg:col-span-1 lg:sticky lg:top-24 self-start">
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Links</CardTitle>
                            </CardHeader>
                            <Separator />
                            <CardContent className="p-2">
                                <nav className="flex flex-col gap-1">
                                    {formSections.map(section => (
                                        <QuickLink key={section.id} href={`#${section.id}`} icon={section.icon}>
                                            {section.title}
                                        </QuickLink>
                                    ))}
                                </nav>
                            </CardContent>
                        </Card>
                    </aside>
                    <main className="lg:col-span-3 space-y-8">
                        <FormSection id="overview" title="Company Overview">
                            <FormField label="Brand / Company Name"><Input placeholder="e.g., Prestige Group" /></FormField>
                            <FormField label="Tagline/Slogan"><Input placeholder="Enter Tagline or Slogan" /></FormField>
                            <FormField label="Headquarters"><Input placeholder="Enter Headquarters Location" /></FormField>
                            <FormField label="Year of Establishment"><Input type="number" placeholder="e.g., 1986" /></FormField>
                            <FormField label="Projects Completed"><Input type="number" placeholder="e.g., 280" /></FormField>
                            <FormField label="Ongoing Projects"><Input type="number" placeholder="e.g., 20" /></FormField>
                            <FormField label="Upcoming Projects"><Input type="number" placeholder="e.g., 10" /></FormField>
                            <FormField label="Total Years of Experience"><Input type="number" placeholder="e.g., 35" /></FormField>
                            <FormField label="Company Logo (PNG/SVG)" className="md:col-span-2"><FileUpload label="1:1 Ratio Recommended (SVG, PNG, JPG)" aspect="square" /></FormField>
                            <FormField label="Builder Category">
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="premium">Premium</SelectItem>
                                        <SelectItem value="luxury">Luxury</SelectItem>
                                        <SelectItem value="budget">Budget</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                            <FormField label="Cities of Operation (Comma separated)"><Input placeholder="e.g., Bangalore, Chennai, Hyderabad" /></FormField>
                            <FormField label="Total Number of Centers"><Input type="number" placeholder="e.g., 250" /></FormField>
                            <FormField label="Total Built-up Area (in million sq. ft.)"><Input type="number" placeholder="e.g., 150" /></FormField>
                            <FormField label="Total Clients Served"><Input type="number" placeholder="e.g., 5000" /></FormField>
                            <FormField label="License Number"><Input placeholder="e.g., RERA-KAR-2021-0012345" /></FormField>
                            <FormField label="Certificate"><Input placeholder="e.g., ISO 9001:2015 Certified" /></FormField>
                        </FormSection>

                        <FormSection id="description" title="Company Description">
                            <FormField label="Short Description (100-120 words)" className="md:col-span-2"><Textarea placeholder="A brief introduction to the company..." /></FormField>
                            <FormField label="Detailed Description (200-300 words)" className="md:col-span-2"><Textarea placeholder="More details about the company's history, vision, and values..." rows={5} /></FormField>
                            <FormField label="Mission Statement"><Textarea placeholder="Enter mission statement" /></FormField>
                            <FormField label="Vision Statement"><Textarea placeholder="Enter vision statement" /></FormField>
                            <FormField label="Key Differentiators / USPs (Bullet points)" className="md:col-span-2"><Textarea placeholder="- Focus on quality&#x0a;- Customer-centric approach&#x0a;- Innovative designs" rows={4} /></FormField>
                            <FormField label="Largest Campus Details"><Input placeholder="Location + Seating Capacity" /></FormField>
                            <FormField label="Other Flagship Locations (optional)"><Input placeholder="e.g., Location 1, Location 2" /></FormField>
                            <FormField label="Minimum Lock-in Period"><Input placeholder="e.g., 12 Months" /></FormField>
                            <FormField label="Expansion / Contraction Flexibility">
                                <RadioGroup defaultValue="yes" className="flex items-center gap-4">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="yes" id="flex-yes" />
                                        <Label htmlFor="flex-yes">Yes</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="no" id="flex-no" />
                                        <Label htmlFor="flex-no">No</Label>
                                    </div>
                                </RadioGroup>
                            </FormField>
                        </FormSection>

                        <FormSection id="social" title="Social Media & Website">
                            <FormField label="Official Website">
                                <div className="relative">
                                    <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input type="url" placeholder="https://www.builder.com" className="pl-10" />
                                </div>
                            </FormField>
                            <FormField label="Facebook URL">
                                <div className="relative">
                                    <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input type="url" placeholder="https://facebook.com/builder" className="pl-10" />
                                </div>
                            </FormField>
                            <FormField label="LinkedIn URL">
                                <div className="relative">
                                    <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input type="url" placeholder="https://linkedin.com/company/builder" className="pl-10" />
                                </div>
                            </FormField>
                            <FormField label="Instagram URL">
                                <div className="relative">
                                    <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input type="url" placeholder="https://instagram.com/builder" className="pl-10" />
                                </div>
                            </FormField>
                            <FormField label="YouTube URL">
                                <div className="relative">
                                    <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input type="url" placeholder="https://youtube.com/@builder" className="pl-10" />
                                </div>
                            </FormField>
                        </FormSection>
                        
                        <FormSection id="basic-details" title="Basic Details">
                            <FormField label="Center Name"><Input placeholder="e.g., Prestige Tech Park" /></FormField>
                            <FormField label="Micromarket / Area"><Input placeholder="e.g., Marathahalli-Sarjapur Outer Ring Road" /></FormField>
                            <FormField label="City"><Input placeholder="e.g., Bangalore" /></FormField>
                            <FormField label="Full Address" className="md:col-span-2"><Textarea placeholder="Enter the full address" /></FormField>
                            <FormField label="Google Map Location Link"><Input type="url" placeholder="https://maps.google.com/..." /></FormField>
                            <FormField label="Contact Email*"><Input type="email" placeholder="contact@builder.com" /></FormField>
                            <FormField label="Phone Number*"><Input type="tel" placeholder="+91 XXXXXXXXXX" /></FormField>
                            <FormField label="Center Images (5-8 photos)" className="md:col-span-2"><FileUpload label="16:9 Ratio Recommended (High-resolution images)" aspect="video" /></FormField>
                            <FormField label="Promotional Video URL" className="md:col-span-2">
                                <Input type="url" placeholder="https://youtube.com/watch?v=..." />
                                <p className="text-xs text-muted-foreground">YouTube, Vimeo, or other video platform URL</p>
                            </FormField>
                        </FormSection>

                        <FormSection id="specialties" title="Specialties" description="Select all specialties of the builder.">
                            <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="flex items-center space-x-2"><Checkbox id="spec-residential" /><Label htmlFor="spec-residential">Residential</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="spec-commercial" /><Label htmlFor="spec-commercial">Commercial</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="spec-hospitality" /><Label htmlFor="spec-hospitality">Hospitality</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="spec-retail" /><Label htmlFor="spec-retail">Retail</Label></div>
                            </div>
                        </FormSection>

                        <FormSection id="availability" title="Availability Status">
                            <div className="md:col-span-2">
                                <RadioGroup defaultValue="ready" className="flex flex-col md:flex-row gap-4">
                                    <Label className="font-semibold w-full md:w-auto">Listing Category:</Label>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="new-launch" id="as-new" /><Label htmlFor="as-new">New Launch</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="upcoming" id="as-upcoming" /><Label htmlFor="as-upcoming">Upcoming</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="ready" id="as-ready" /><Label htmlFor="as-ready">Ready to Move In</Label></div>
                                </RadioGroup>
                            </div>
                        </FormSection>

                        <FormSection id="director" title="Director/Chairman Information">
                            <FormField label="Director Name"><Input placeholder="Enter Director's Name" /></FormField>
                            <FormField label="Position"><Input placeholder="e.g., CEO, Managing Director" /></FormField>
                            <FormField label="Quote/Profile" className="md:col-span-2"><Textarea placeholder="Enter director's quote or brief profile" /></FormField>
                        </FormSection>

                        <FormSection id="key-people" title="Key People">
                            <div className="md:col-span-2 space-y-4">
                                {keyPeople.map((person, index) => (
                                    <div key={index} className="p-4 border rounded-lg space-y-6 relative bg-muted/30">
                                        {keyPeople.length > 1 && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 h-6 w-6 text-muted-foreground"
                                                onClick={() => handleRemovePerson(index)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                        <h4 className="font-semibold">Person {index + 1}</h4>
                                        <FormField label="Photo Upload">
                                            <FileUpload label="1:1 Ratio Recommended" aspect="square" />
                                        </FormField>
                                        <FormField label="Name">
                                            <Input
                                                placeholder="Enter name"
                                                value={person.name}
                                                onChange={(e) => handlePersonChange(index, 'name', e.target.value)}
                                            />
                                        </FormField>
                                        <FormField label="Designation">
                                            <Input
                                                placeholder="e.g., Chief Architect"
                                                value={person.designation}
                                                onChange={(e) => handlePersonChange(index, 'designation', e.target.value)}
                                            />
                                        </FormField>
                                        <FormField label="Short Bio" className="md:col-span-2">
                                            <Textarea
                                                placeholder="Enter a brief biography"
                                                value={person.bio}
                                                onChange={(e) => handlePersonChange(index, 'bio', e.target.value)}
                                            />
                                        </FormField>
                                    </div>
                                ))}
                                <Button variant="outline" onClick={handleAddPerson}>Add Person</Button>
                            </div>
                        </FormSection>
                        
                        <FormSection id="relationship-manager" title="Relationship Manager">
                            <FormField label="RM Name"><Input placeholder="e.g., Jane Doe" /></FormField>
                            <FormField label="RM Designation"><Input placeholder="e.g., Senior Manager" /></FormField>
                            <FormField label="RM Profile Photo" className="md:col-span-2"><FileUpload label="1:1 Ratio Recommended (Profile Picture)" aspect="square" /></FormField>
                            <FormField label="Contact Number (Call)"><Input type="tel" placeholder="+91 98765 43210" /></FormField>
                            <FormField label="WhatsApp Number"><Input type="tel" placeholder="+91 98765 43210" /></FormField>
                            <FormField label="Email ID"><Input type="email" placeholder="jane.doe@example.com" /></FormField>
                        </FormSection>

                        <FormSection id="awards" title="Awards & Recognition">
                            <div className="md:col-span-2 space-y-4">
                                {awards.map((award, index) => (
                                    <div key={index} className="p-4 border rounded-lg space-y-6 relative bg-muted/30">
                                        {awards.length > 1 && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 h-6 w-6 text-muted-foreground"
                                                onClick={() => handleRemoveAward(index)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                        <h4 className="font-semibold">Award {index + 1}</h4>
                                        <FormField label="Award Icon/Image">
                                            <FileUpload label="Upload Icon" aspect="square" />
                                        </FormField>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField label="Award Title">
                                                <Input
                                                    placeholder="Enter award title"
                                                    value={award.title}
                                                    onChange={(e) => handleAwardChange(index, 'title', e.target.value)}
                                                />
                                            </FormField>
                                            <FormField label="Award Organisation">
                                                <Input
                                                    placeholder="Enter awarding organisation"
                                                    value={award.organisation}
                                                    onChange={(e) => handleAwardChange(index, 'organisation', e.target.value)}
                                                />
                                            </FormField>
                                        </div>
                                    </div>
                                ))}
                                <Button variant="outline" onClick={handleAddAward}>Add Award</Button>
                            </div>
                        </FormSection>

                        <FormSection id="testimonials" title="Client Testimonials">
                            <div className="md:col-span-2 space-y-4">
                                {testimonials.map((testimonial, index) => (
                                    <div key={index} className="p-4 border rounded-lg space-y-6 relative bg-muted/30">
                                        {testimonials.length > 1 && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 h-6 w-6 text-muted-foreground"
                                                onClick={() => handleRemoveTestimonial(index)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                        <h4 className="font-semibold">Testimonial {index + 1}</h4>
                                        <FormField label="Client Photo">
                                            <FileUpload label="1:1 Ratio Recommended" aspect="square" />
                                        </FormField>
                                        <FormField label="Client Name">
                                            <Input
                                                placeholder="Enter client's name"
                                                value={testimonial.name}
                                                onChange={(e) => handleTestimonialChange(index, 'name', e.target.value)}
                                            />
                                        </FormField>
                                        <FormField label="Testimonial">
                                            <Textarea
                                                placeholder="Enter the client testimonial or review"
                                                rows={4}
                                                value={testimonial.testimonial}
                                                onChange={(e) => handleTestimonialChange(index, 'testimonial', e.target.value)}
                                            />
                                        </FormField>
                                    </div>
                                ))}
                                <Button variant="outline" onClick={handleAddTestimonial}>Add Testimonial</Button>
                            </div>
                        </FormSection>
                        
                        <FormSection id="faq" title="Frequently Asked Questions">
                            <div className="md:col-span-2 space-y-4">
                                {faqs.map((faq, index) => (
                                    <div key={index} className="p-4 border rounded-lg space-y-4 relative bg-muted/30">
                                        {faqs.length > 1 && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute top-2 right-2 h-6 w-6 text-muted-foreground"
                                                onClick={() => handleRemoveFaq(index)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                        <h4 className="font-semibold">FAQ {index + 1}</h4>
                                        <FormField label="Question">
                                            <Input
                                                placeholder="Enter question"
                                                value={faq.question}
                                                onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                                            />
                                        </FormField>
                                        <FormField label="Answer">
                                            <Textarea
                                                placeholder="Enter answer"
                                                value={faq.answer}
                                                onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                                            />
                                        </FormField>
                                    </div>
                                ))}
                                <Button variant="outline" onClick={handleAddFaq}>Add FAQ</Button>
                            </div>
                        </FormSection>

                        <FormSection id="seo" title="SEO Settings">
                            <FormField label="Meta Title" className="md:col-span-2">
                                <Input placeholder="Auto-generated from Builder Name" />
                                <p className="text-xs text-muted-foreground text-right">0 characters</p>
                            </FormField>
                            <FormField label="URL Slug" className="md:col-span-2">
                                <div className="flex">
                                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-r-0 border-gray-300 rounded-l-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                                        /builders/
                                    </span>
                                    <Input placeholder="auto-generated-slug" className="rounded-l-none" />
                                </div>
                            </FormField>
                            <FormField label="Meta Description" className="md:col-span-2">
                                <Textarea placeholder="Enter meta description (max 160 characters)" />
                                <p className="text-xs text-muted-foreground text-right">0 / 160 characters</p>
                            </FormField>
                            <FormField label="Keywords" className="md:col-span-2">
                                <Input placeholder="real estate, builder, construction (comma separated)" />
                            </FormField>
                        </FormSection>
                        <div className="flex justify-end gap-4 pt-8">
                            <Button variant="outline" size="lg" onClick={() => router.back()}>Cancel</Button>
                            <Button size="lg" onClick={() => router.back()}>Submit Builder</Button>
                        </div>
                    </main>
                </div>
            </div>
            <Footer />
        </>
    );
}
