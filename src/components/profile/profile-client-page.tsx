'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ProjectCard } from '@/components/projects/project-card';
import { PostCard } from '@/components/posts/post-card';
import { FollowButton } from '@/components/profile/follow-button';
import { Separator } from '@/components/ui/separator';
import type { Project, User, Post } from '@/lib/definitions';

const isProject = (item: Project | Post): item is Project => 'videoUrl' in item;

export function ProfileClientPage({ user, userFeed }: { user: User, userFeed: (Project | Post)[] }) {
  const projectCount = userFeed.filter(isProject).length;

  return (
    <div className="space-y-8">
      <div className="rounded-lg border bg-card p-6">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <Avatar className="h-24 w-24 border-2 border-primary">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
              {user.name}
            </h1>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
            <p className="max-w-prose text-foreground/80">{user.bio}</p>
            <div className="flex flex-wrap justify-center gap-2 pt-2 md:justify-start">
              {user.skills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </div>
          <div>
            <FollowButton />
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex justify-center gap-6 text-center md:justify-start">
          <div>
            <p className="text-xl font-bold">1.2k</p>
            <p className="text-sm text-muted-foreground">Followers</p>
          </div>
          <div>
            <p className="text-xl font-bold">150</p>
            <p className="text-sm text-muted-foreground">Following</p>
          </div>
          <div>
            <p className="text-xl font-bold">{projectCount}</p>
            <p className="text-sm text-muted-foreground">Projects</p>

          </div>
        </div>
      </div>
      
      <div>
        <h2 className="mb-4 text-xl font-semibold tracking-tight font-headline">
          Activity Feed
        </h2>
        {userFeed.length > 0 ? (
          <div className="mx-auto max-w-3xl space-y-6">
            {userFeed.map((item) =>
              isProject(item) ? (
                <ProjectCard key={`project-${item.id}`} project={item} />
              ) : (
                <PostCard key={`post-${item.id}`} post={item} />
              )
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
            <p className="text-lg font-medium">No activity yet</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {user.name} hasn't shared any projects or posts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
