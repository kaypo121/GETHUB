import { ProjectCard } from '@/components/projects/project-card';
import { projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Bot, Gamepad2, LineChart, ShoppingCart, Users, TerminalSquare } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';

export const categories: { name: string; icon: LucideIcon, description: string }[] = [
    { name: 'AI/ML', icon: Bot, description: 'Projects using artificial intelligence and machine learning.' },
    { name: 'Game Dev', icon: Gamepad2, description: 'Games and interactive entertainment.' },
    { name: 'Data Viz', icon: LineChart, description: 'Visualizing complex data in new ways.' },
    { name: 'E-commerce', icon: ShoppingCart, description: 'Platforms for online buying and selling.' },
    { name: 'Social Media', icon: Users, description: 'Apps to connect people and build communities.' },
    { name: 'Dev Tools', icon: TerminalSquare, description: 'Tools and utilities for developers.' },
];

export default function ExplorePage() {
  
  // Sort projects by likes to find popular ones
  const popularProjects = [...projects].sort((a, b) => b.likes - a.likes).slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
          Explore Projects
        </h1>
        <p className="text-muted-foreground">
          Discover new projects, technologies, and developers.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by keyword, tag, or language..."
          className="w-full max-w-lg rounded-lg pl-9 text-base"
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight font-headline">
          Browse by Category
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link href={`/explore/category/${encodeURIComponent(category.name.toLowerCase().replace(' ', '-'))}`} key={category.name} className="block rounded-lg border bg-card text-card-foreground p-4 transition-all hover:bg-muted/50 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <category.icon className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold">{category.name}</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight font-headline">
          Popular This Week
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
