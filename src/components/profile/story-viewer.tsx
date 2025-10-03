'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Post, User } from '@/lib/definitions';
import { formatDistanceToNow } from 'date-fns';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '../ui/card';

interface StoryViewerProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  user: User;
  stories: Post[];
}

export function StoryViewer({
  isOpen,
  onOpenChange,
  user,
  stories,
}: StoryViewerProps) {
  const validStories = stories?.filter(story => story && story.id) || [];

  if (!validStories.length) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 border-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Stories by {user.name}</DialogTitle>
        </DialogHeader>
        <Carousel className="w-full">
          <CarouselContent>
            {stories.map((story) => (
              <CarouselItem key={story.id}>
                <div className="relative aspect-square w-full sm:aspect-[9/16]">
                  {story.videoUrl ? (
                    <video
                      src={story.videoUrl}
                      className="h-full w-full object-cover rounded-lg"
                      autoPlay
                      controls
                      loop
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
                      <p className="p-8 text-center text-muted-foreground">
                        {story.content}
                      </p>
                    </div>
                  )}

                  <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/50 to-transparent rounded-t-lg">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full p-0.5 animate-story-border">
                        <Avatar className="h-10 w-10 border-2 border-background">
                          <AvatarImage src={user.avatarUrl} alt={user.name} />
                          <AvatarFallback>
                            {user.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-white/80">
                          {formatDistanceToNow(new Date(story.createdAt), {
                            addSuffix: true,
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                  {story.content && (
                    <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent rounded-b-lg">
                      <p className="text-sm text-white text-center drop-shadow-md">{story.content}</p>
                    </div>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {stories.length > 1 && (
            <>
              <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
              <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
            </>
          )}
        </Carousel>
      </DialogContent>
    </Dialog>
  );
}
