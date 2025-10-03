import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import { ProjectDetails } from '@/components/projects/project-details';

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}
