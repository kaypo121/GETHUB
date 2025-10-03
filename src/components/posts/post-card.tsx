'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import type { Post, User } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LikeButton } from '@/components/projects/like-button';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { StoryViewer } from '../profile/story-viewer';
import { posts } from '@/lib/data';


interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [isStoryViewerOpen, setIsStoryViewerOpen] = useState(false);
  const userPosts = posts.filter(p => p.author.id === post.author.id);

  const AvatarComponent = () => (
     <div
      className={cn(
        'rounded-full p-0.5',
        post.author.hasStories && 'animate-story-border'
      )}
    >
      <Avatar className="h-10 w-10 border-2 border-background">
        <AvatarImage
          src={post.author.avatarUrl}
          alt={post.author.name}
        />
        <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
      </Avatar>
    </div>
  );

  return (
    <>
    <Card className="transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="flex-row items-start gap-4">
        {post.author.hasStories ? (
           <button onClick={() => setIsStoryViewerOpen(true)}>
             <AvatarComponent />
           </button>
        ) : (
          <Link href={`/profile/${post.author.username}`}>
            <AvatarComponent />
          </Link>
        )}
        
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
             <Link
                href={`/profile/${post.author.username}`}
                className="font-semibold hover:underline"
              >
                {post.author.name}
              </Link>
              <span className="text-sm text-muted-foreground">@{post.author.username}</span>
          </div>
           <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-foreground/90">{post.content}</p>
      </CardContent>
      <CardFooter className="flex items-center gap-2 border-t pt-3 pb-3">
        <LikeButton initialLikes={post.likes} />
        <Button variant="ghost" size="sm" asChild>
           {/* In a real app, this would link to the post detail view */}
          <Link href="#">
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
            <span className="ml-2 tabular-nums">{post.comments}</span>
          </Link>
        </Button>
      </CardFooter>
    </Card>
    {post.author.hasStories && (
      <StoryViewer 
        isOpen={isStoryViewerOpen} 
        onOpenChange={setIsStoryViewerOpen}
        user={post.author}
        stories={userPosts}
      />
    )}
    </>
  );
}
