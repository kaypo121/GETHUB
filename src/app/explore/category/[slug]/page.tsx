import { ProjectCard } from '@/components/projects/project-card';
import { projects } from '@/lib/data';
import { categories } from '@/app/explore/page';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryName = decodeURIComponent(params.slug).replace('-', ' ');
  const category = categories.find(
    (c) => c.name.toLowerCase() === categoryName.toLowerCase()
  );

  if (!category) {
    notFound();
  }

  const filteredProjects = projects.filter((project) =>
    project.tags.some(tag => tag.toLowerCase() === category.name.toLowerCase().split('/')[0]) ||
    project.tags.some(tag => tag.toLowerCase().replace(' ', '') === category.name.toLowerCase().replace(' ', ''))
  );

  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" asChild>
          <Link href="/explore" className="mb-4 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ChevronLeft className="h-4 w-4" />
            Back to Explore
          </Link>
        </Button>
        <div className="flex items-center gap-4">
          <category.icon className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
            {category.name}
          </h1>
        </div>
        <p className="mt-2 text-muted-foreground">{category.description}</p>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
            <p className="text-lg font-medium">No projects found</p>
            <p className="mt-2 text-sm text-muted-foreground">
              There are no projects in this category yet. Why not be the first?
            </p>
             <Button asChild className="mt-4">
              <Link href="/submit">Share Your Project</Link>
            </Button>
          </div>
      )}
    </div>
  );
}
