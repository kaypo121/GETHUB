'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { UserPlus, UserCheck, UserMinus } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FollowButton() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <Button
      onClick={handleFollow}
      variant={isFollowing ? 'outline' : 'default'}
      className="w-28"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {isFollowing ? (
        isHovering ? (
          <>
            <UserMinus className="mr-2 h-4 w-4" />
            Unfollow
          </>
        ) : (
          <>
            <UserCheck className="mr-2 h-4 w-4" />
            Following
          </>
        )
      ) : (
        <>
          <UserPlus className="mr-2 h-4 w-4" />
          Follow
        </>
      )}
    </Button>
  );
}
