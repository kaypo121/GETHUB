import { notifications, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BellRing, Check, Mail, UserPlus, Compass } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
        Notifications
      </h1>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Recent Activity</CardTitle>
          <CardDescription>
            Check out what's new with your projects and followers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-muted/50"
            >
              <Avatar className="mt-1 h-10 w-10 border">
                <AvatarImage src={notification.user.avatarUrl} alt={notification.user.name}/>
                <AvatarFallback>{notification.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm">
                  <Link href={`/profile/${notification.user.username}`} className="font-semibold hover:underline">
                    {notification.user.name}
                  </Link>
                  {' '}
                  {notification.type === 'like' && `liked your project `}
                  {notification.type === 'comment' && `commented on your project `}
                  {notification.type === 'follow' && 'started following you.'}
                  {notification.project && (
                    <Link href={`/projects/${notification.project.id}`} className="font-semibold hover:underline">
                      {notification.project.title}
                    </Link>
                  )}
                </p>
                {notification.type === 'comment' && notification.comment_preview && (
                  <p className="mt-1 rounded-md border bg-background p-2 text-sm text-muted-foreground">
                    "{notification.comment_preview}"
                  </p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(notification.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
              {!notification.read && (
                 <div className="h-2.5 w-2.5 rounded-full bg-primary mt-2"></div>
              )}
            </div>
          ))}
           <div className="flex items-center gap-4 p-3 text-muted-foreground">
              <Check className="h-10 w-10 "/>
              <div className="flex-1">
                <p className="text-sm font-medium">You're all caught up!</p>
                <p className="text-sm">
                  Why not{' '}
                  <Link href="/explore" className="text-primary hover:underline">
                    explore new projects
                  </Link>
                  ?
                </p>
              </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
