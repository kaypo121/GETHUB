'use server';

import { suggestRelevantTags } from '@/ai/flows/suggest-relevant-tags';
import { projects, users } from '@/lib/data';
import type { Project, FileSystemNode, User } from '@/lib/definitions';
import { PlaceHolderImages } from './placeholder-images';
import { redirect } from 'next/navigation';

export async function getTagSuggestions(projectDescription: string): Promise<{ tags?: string[], error?: string }> {
  if (!projectDescription || projectDescription.trim().length < 10) {
    return { error: 'Please provide a longer description for better suggestions.' };
  }
  
  try {
    const result = await suggestRelevantTags({ projectDescription });
    return { tags: result.tags };
  } catch (error) {
    console.error('Error fetching tag suggestions:', error);
    return { error: 'Failed to suggest tags. Please try again later.' };
  }
}

export async function createProject(formData: FormData) {
  const currentUser = users[0]; // Mock current user
  const newId = (projects.length + 1).toString();
  
  const filesData = formData.get('files') as string;
  const files: FileSystemNode[] = filesData ? JSON.parse(filesData) : [];
  
  const collaboratorUsernames = (formData.get('collaborators') as string)
    ?.split(',')
    .map(u => u.trim())
    .filter(Boolean) || [];
    
  const collaborators: User[] = collaboratorUsernames
    .map(username => users.find(u => u.username === username))
    .filter((user): user is User => !!user);
  
  const newProject: Project = {
    id: newId,
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    videoUrl: formData.get('videoUrl') as string,
    videoThumbnailUrl: `https://picsum.photos/seed/${newId}/600/400`,
    files: files,
    tags: (formData.get('tags') as string).split(',').map(t => t.trim()).filter(Boolean),
    author: currentUser,
    collaborators: collaborators,
    likes: 0,
    comments: 0,
    createdAt: new Date().toISOString(),
  };

  projects.unshift(newProject);
  
  redirect('/');
}
