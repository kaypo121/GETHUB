'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface LikeButtonProps {
  initialLikes: number;
}

export function LikeButton({ initialLikes }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikes);

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLike}
      className="group"
    >
      <Heart
        className={cn(
          'h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:fill-red-500 group-hover:text-red-500',
          liked ? 'fill-red-500 text-red-500' : ''
        )}
      />
      <span className="ml-2 tabular-nums">{likeCount}</span>
    </Button>
  );
}
