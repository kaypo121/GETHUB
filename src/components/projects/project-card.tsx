'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, PlayCircle } from 'lucide-react';
import type { Project } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LikeButton } from './like-button';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { StoryViewer } from '../profile/story-viewer';
import { posts } from '@/lib/data';


interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isStoryViewerOpen, setIsStoryViewerOpen] = useState(false);
  const userPosts = posts?.filter(p => p?.author?.id === project?.author?.id) || [];

  const AvatarComponent = () => (
    <div
      className={cn(
        'rounded-full p-0.5',
        project.author.hasStories && 'animate-story-border'
      )}
    >
      <Avatar className="h-10 w-10 border-2 border-background">
        <AvatarImage
          src={project.author.avatarUrl}
          alt={project.author.name}
        />
        <AvatarFallback>{project.author.name.charAt(0)}</AvatarFallback>
      </Avatar>
    </div>
  );

  return (
    <>
      <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl group">
        <Link href={`/projects/${project.id}`} className="block">
          <div className="aspect-video w-full overflow-hidden relative">
            <Image
              src={project.videoThumbnailUrl}
              alt={`Thumbnail for ${project.title}`}
              width={600}
              height={400}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="app interface"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <PlayCircle className="h-12 w-12 text-white/80" />
            </div>
          </div>
        </Link>
        <CardHeader className="flex-row items-center gap-3">
          {project.author.hasStories ? (
            <button onClick={() => setIsStoryViewerOpen(true)}>
              <AvatarComponent />
            </button>
          ) : (
            <Link href={`/profile/${project.author.username}`}>
              <AvatarComponent />
            </Link>
          )}
          <div className="flex-1">
            <CardTitle className="text-lg font-bold">
              <Link href={`/projects/${project.id}`} className="hover:underline">
                {project.title}
              </Link>
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              by{' '}
              <Link
                href={`/profile/${project.author.username}`}
                className="font-medium hover:underline"
              >
                {project.author.name}
              </Link>
              <span className="ml-2 text-xs">
                {formatDistanceToNow(new Date(project.createdAt), { addSuffix: true })}
              </span>
            </p>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags?.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-start gap-2">
          <LikeButton initialLikes={project.likes} />
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/projects/${project.id}#comments`}>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
              <span className="ml-2 tabular-nums">{project.comments}</span>
            </Link>
          </Button>
        </CardFooter>
      </Card>
      {project.author.hasStories && (
        <StoryViewer
          isOpen={isStoryViewerOpen}
          onOpenChange={setIsStoryViewerOpen}
          user={project.author}
          stories={userPosts}
        />
      )}
    </>
  );
}
