'use client';

import { useState, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import type { User } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Video, FileUp, X } from 'lucide-react';
import { Input } from '../ui/input';

const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg'];

export function CreatePostForm({ user }: { user: User }) {
  const [content, setContent] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && ALLOWED_VIDEO_TYPES.includes(file.type)) {
      setVideoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else if (file) {
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please upload a valid video file (MP4, WebM, OGG).',
      });
    }
  };

  const removeVideo = () => {
    setVideoFile(null);
    setVideoPreview(null);
    if(videoInputRef.current) {
        videoInputRef.current.value = '';
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !videoFile) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log('New post submitted:', { content, video: videoFile?.name, userId: user.id });
      toast({
        title: 'Update Posted!',
        description: 'Your status has been shared with the community.',
      });
      setContent('');
      removeVideo();
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <Card>
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="flex items-start gap-4">
          <Avatar>
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`What's on your mind, ${user.name.split(' ')[0]}?`}
              className="min-h-20"
            />

            {videoPreview && (
              <div className="relative aspect-video rounded-lg overflow-hidden border">
                <video src={videoPreview} className="w-full h-full object-cover" controls />
                 <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={removeVideo}>
                   <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            <div className="flex justify-between items-center">
              <Input
                type="file"
                ref={videoInputRef}
                accept={ALLOWED_VIDEO_TYPES.join(',')}
                className="hidden"
                onChange={handleVideoFileChange}
              />
              <Button type="button" variant="ghost" size="icon" onClick={() => videoInputRef.current?.click()}>
                <Video className="h-5 w-5 text-muted-foreground" />
                <span className="sr-only">Add video</span>
              </Button>

              <Button type="submit" disabled={(!content.trim() && !videoFile) || isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Posting...' : 'Post Update'}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
