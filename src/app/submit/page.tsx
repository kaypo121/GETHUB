import { ProjectForm } from '@/components/projects/project-form';

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
          Share Your Project
        </h1>
        <p className="text-muted-foreground">
          Showcase your work to the developer community. Fill out the details below.
        </p>
      </div>
      <ProjectForm />
    </div>
  );
}
