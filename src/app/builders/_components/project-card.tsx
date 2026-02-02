
import { Project } from "@/lib/builders";
import Image from "next/image";
import Link from "next/link";

export const ProjectCard = ({ project, view }: { project: Project; view: 'grid' | 'list' }) => {
    
    if (view === 'list') {
        return (
            <Link href={`/property/${project.id}`} className="flex items-center gap-2 p-2 rounded-lg border bg-background hover:bg-muted/50 cursor-pointer">
                <div className="relative h-20 w-20 rounded-md overflow-hidden shrink-0">
                    <Image src={project.imageUrl} alt={project.name} fill className="object-cover" data-ai-hint={project.imageHint} />
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate text-sm">{project.name}</h4>
                    <p className="text-sm text-muted-foreground truncate">{project.location}</p>
                    <p className="text-sm font-bold text-primary mt-0.5">{project.price}</p>
                </div>
            </Link>
        )
    }
    
    // Grid view for horizontal scroll in list view
    return (
        <Link href={`/property/${project.id}`} className="w-40 flex-shrink-0 group">
            <div className="relative h-24 rounded-lg overflow-hidden group-hover:shadow-md transition-shadow">
                <Image src={project.imageUrl} alt={project.name} fill className="object-cover" data-ai-hint={project.imageHint} />
            </div>
            <div className="mt-2">
                <h4 className="font-semibold truncate text-sm group-hover:text-primary">{project.name}</h4>
                <p className="text-xs text-muted-foreground truncate">{project.location}</p>
                <p className="text-sm font-bold text-primary mt-1">{project.price}</p>
            </div>
        </Link>
    );
}
