import { ProjectCard } from '@/components/projects/project-card';
import { PostCard } from '@/components/posts/post-card';
import { CreatePostForm } from '@/components/posts/create-post-form';
import { projects, posts, users } from '@/lib/data';
import type { Project, Post } from '@/lib/definitions';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const currentUser = users[0];

  // Combine projects and posts into a single feed
  const feedItems = [...projects, ...posts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const isProject = (item: Project | Post): item is Project => 'videoThumbnailUrl' in item;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
        Home Feed
      </h1>
      
      <CreatePostForm user={currentUser} />
      
      <Separator />

      <div className="space-y-6">
        {feedItems.map((item) => (
          isProject(item) 
            ? <ProjectCard key={`feed-project-${item.id}`} project={item} />
            : <PostCard key={`feed-post-${item.id}`} post={item} />
        ))}
      </div>
    </div>
  );
}
