'use client';

import Link from 'next/link';
import { projects, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LikeButton } from '@/components/projects/like-button';
import { MessageCircle, Send, Download, Loader2 } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { Input } from '@/components/ui/input';
import { FileExplorer } from '@/components/projects/file-explorer';
import React, { useState } from 'react';
import type { Project, User, FileSystemNode } from '@/lib/definitions';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import JSZip from 'jszip';
import { useToast } from '@/hooks/use-toast';


// Mock comment structure
type Comment = {
  id: string;
  user: User;
  content: string;
  createdAt: string;
};

// Mock current user
const currentUser = users[0];

export function ProjectDetails({ project }: { project: Project }) {
  const [comment, setComment] = useState('');
  const [isCloning, setIsCloning] = useState(false);
  const { toast } = useToast();

  const initialComments: Comment[] = [
    {
      id: '1',
      user: users[1],
      content: 'This is so cool! Really clean implementation. How did you decide on this tech stack?',
      createdAt: '2024-05-21T10:00:00Z',
    },
  ];

  const [comments, setComments] = useState<Comment[]>(initialComments);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      const newComment: Comment = {
        id: (comments.length + 2).toString(),
        user: currentUser,
        content: comment,
        createdAt: new Date().toISOString(),
      };
      setComments([newComment, ...comments]);
      setComment('');
    }
  };

  const addFilesToZip = (zip: JSZip, nodes: FileSystemNode[], path: string) => {
    nodes.forEach(node => {
      const currentPath = path ? `${path}/${node.name}` : node.name;
      if (node.type === 'directory') {
        addFilesToZip(zip, node.children, currentPath);
      } else {
        zip.file(currentPath, node.content);
      }
    });
  };

  const handleCloneProject = async () => {
    setIsCloning(true);
    const { dismiss, update } = toast({
      title: 'Cloning Project',
      description: 'Preparing download, please wait...',
    });

    try {
      // Give the UI a moment to show the initial toast
      await new Promise(resolve => setTimeout(resolve, 100));

      const zip = new JSZip();
      addFilesToZip(zip, project.files, '');
      
      const content = await zip.generateAsync({ type: 'blob' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = `${project.title.replace(/\s+/g, '_')}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

      update({
        id: 'clone-toast',
        title: 'Project Cloned!',
        description: 'Your download has started.',
      });

    } catch (error) {
       update({
        id: 'clone-toast',
        variant: 'destructive',
        title: 'Error Cloning Project',
        description: 'There was an issue creating the project archive. Please try again.',
      });
      console.error("Cloning error:", error);
    } finally {
      setIsCloning(false);
      // Dismiss the toast after a few seconds
      setTimeout(() => dismiss(), 3000);
    }
  };


  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {/* Video Player */}
          <div className="aspect-video w-full overflow-hidden rounded-lg border bg-card shadow-sm">
            <video
              src={project.videoUrl}
              controls
              className="h-full w-full object-cover"
              poster={project.videoThumbnailUrl}
            />
          </div>

          {/* Project Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-headline">{project.title}</CardTitle>
              <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="font-medium">By</span>
                   <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                         <Link href={`/profile/${project.author.username}`} className="flex items-center gap-2 hover:underline">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={project.author.avatarUrl} alt={project.author.name} />
                            <AvatarFallback>{project.author.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{project.author.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                 {project.collaborators && project.collaborators.length > 0 && (
                   <div className="flex items-center gap-2">
                     <span className="font-medium">with</span>
                     <div className="flex -space-x-3">
                       <TooltipProvider>
                        {project.collaborators.map(collaborator => (
                           <Tooltip key={collaborator.id}>
                            <TooltipTrigger asChild>
                               <Link href={`/profile/${collaborator.username}`}>
                                <Avatar className="h-8 w-8 border-2 border-background hover:ring-2 hover:ring-primary">
                                  <AvatarImage src={collaborator.avatarUrl} alt={collaborator.name} />
                                  <AvatarFallback>{collaborator.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                              </Link>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{collaborator.name}</p>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                      </TooltipProvider>
                    </div>
                  </div>
                )}
              </div>
               <p className="pt-2 text-sm text-muted-foreground">
                  Posted on {format(new Date(project.createdAt), 'MMM d, yyyy')}
                </p>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 border-t pt-4">
                <LikeButton initialLikes={project.likes} />
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="ml-2 tabular-nums">{comments.length}</span>
                </Button>
                 <Button variant="outline" size="sm" onClick={handleCloneProject} disabled={isCloning}>
                   {isCloning ? (
                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                   ) : (
                     <Download className="mr-2 h-4 w-4" />
                   )}
                  <span>{isCloning ? 'Cloning...' : 'Clone'}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {/* File Explorer */}
          <div className="sticky top-20 space-y-6">
            <FileExplorer files={project.files} />
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div id="comments">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{comments.length} Comments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleCommentSubmit} className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={currentUser.avatarUrl} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="relative flex-1">
                 <Input 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Leave a comment..." 
                    className="pr-12"
                  />
                 <Button type="submit" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                    <Send className="h-4 w-4"/>
                 </Button>
              </div>
            </form>
            
            {comments.map(comment => (
              <div key={comment.id} className="flex items-start gap-4">
                 <Avatar>
                  <AvatarImage src={comment.user.avatarUrl} alt={comment.user.name} />
                  <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm">
                    <Link href={`/profile/${comment.user.username}`} className="font-semibold hover:underline">{comment.user.name}</Link>
                    <span className="ml-2 text-xs text-muted-foreground">
                       {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                    </span>
                  </p>
                  <p className="text-sm text-foreground/90">{comment.content}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    