'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileUp, Loader2, Wand2, X } from 'lucide-react';
import { useState, useRef } from 'react';
import { getTagSuggestions, createProject } from '@/app/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { FileSystemNode } from '@/lib/definitions';
import { cn } from '@/lib/utils';

const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg'];

const projectFormSchema = z.object({
  title: z
    .string()
    .min(3, { message: 'Title must be at least 3 characters.' }),
  description: z
    .string()
    .min(10, { message: 'Description must be at least 10 characters.' }),
  videoFile: z
    .any()
    .refine((file) => file, 'Video is required.'),
  codeFiles: z
    .any()
    .refine((files) => files?.length > 0, 'At least one code file is required.'),
  tags: z.string().optional(),
  collaborators: z.string().optional(),
});

type ProjectFormValues = z.infer<typeof projectFormSchema>;

// Helper to convert a file to a data URL
const fileToDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Helper to read file content as text
const readFileContent = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsText(file);
  });
};


export function ProjectForm() {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [uploadedCodeFiles, setUploadedCodeFiles] = useState<File[]>([]);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const codeInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: '',
      description: '',
      tags: '',
      collaborators: '',
    },
  });

  const handleSuggestTags = async () => {
    const description = form.getValues('description');
    if (!description || description.trim().length < 10) {
      toast({
        variant: 'destructive',
        title: 'Description too short',
        description:
          'Please write a longer description before suggesting tags.',
      });
      return;
    }

    setIsSuggesting(true);
    const result = await getTagSuggestions(description);
    if (result.tags) {
      const currentTags = form.getValues('tags') || '';
      const newTags = Array.from(
        new Set([
          ...currentTags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          ...result.tags,
        ])
      ).join(', ');
      form.setValue('tags', newTags, { shouldValidate: true });
      toast({
        title: 'Tags suggested!',
        description: 'AI-powered suggestions have been added.',
      });
    } else if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    setIsSuggesting(false);
  };
  
  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue('videoFile', file, { shouldValidate: true });
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCodeFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newFiles = [...uploadedCodeFiles, ...files];
      setUploadedCodeFiles(newFiles);
      form.setValue('codeFiles', newFiles, { shouldValidate: true });
    }
  };
  
  const removeCodeFile = (index: number) => {
    const newFiles = [...uploadedCodeFiles];
    newFiles.splice(index, 1);
    setUploadedCodeFiles(newFiles);
    form.setValue('codeFiles', newFiles.length > 0 ? newFiles : null, { shouldValidate: true });
  }

  async function onSubmit(data: ProjectFormValues) {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    if (data.tags) formData.append('tags', data.tags);
    if (data.collaborators) formData.append('collaborators', data.collaborators);
    
    // Handle video file
    const videoUrl = await fileToDataURL(data.videoFile);
    formData.append('videoUrl', videoUrl);

    // Handle code files
    const fileSystem: FileSystemNode[] = [];
    for (const file of data.codeFiles) {
        const content = await readFileContent(file);
        // This is a simplified version, we'll place all files in the root
        fileSystem.push({
            type: 'file',
            name: file.name,
            content: content,
        });
    }
    formData.append('files', JSON.stringify(fileSystem));

    try {
      await createProject(formData);
      toast({
        title: 'Project Submitted!',
        description: 'Your project is now live for the community to see.',
      });
      form.reset();
      setVideoPreview(null);
      setUploadedCodeFiles([]);
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Error Submitting Project',
        description: 'There was an issue submitting your project. Please try again.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Project Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., My Awesome App" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your project..."
                      className="min-h-32"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    A short, friendly description of what your project does.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="videoFile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Video</FormLabel>
                  <FormControl>
                    <div
                      className="relative flex h-48 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center hover:bg-muted/75"
                      onClick={() => videoInputRef.current?.click()}
                    >
                      <Input
                        type="file"
                        ref={videoInputRef}
                        accept={ALLOWED_VIDEO_TYPES.join(',')}
                        className="hidden"
                        onChange={handleVideoFileChange}
                      />
                      {videoPreview ? (
                        <video src={videoPreview} className="h-full w-full object-contain rounded-md" />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <FileUp className="h-8 w-8" />
                          <span>Click to upload video</span>
                          <span className="text-xs">MP4, WebM, OGG</span>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Code, Tags & Collaborators</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <FormField
              control={form.control}
              name="codeFiles"
              render={() => (
                <FormItem>
                  <FormLabel>Code Files</FormLabel>
                  <FormControl>
                     <div
                      className="relative flex min-h-32 w-full cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed bg-muted/50 p-4 text-center hover:bg-muted/75"
                       onClick={() => codeInputRef.current?.click()}
                    >
                       <Input
                        type="file"
                        ref={codeInputRef}
                        multiple
                        className="hidden"
                        onChange={handleCodeFilesChange}
                        />
                         <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <FileUp className="h-8 w-8" />
                          <span>Click to upload code files</span>
                        </div>
                    </div>
                  </FormControl>
                  {uploadedCodeFiles.length > 0 && (
                     <div className="mt-4 space-y-2">
                      <h4 className="font-medium text-sm">Uploaded files:</h4>
                       <ul className="list-inside list-disc space-y-1 rounded-md border bg-background p-3 text-sm">
                        {uploadedCodeFiles.map((file, index) => (
                           <li key={index} className="flex items-center justify-between">
                            <span>{file.name}</span>
                             <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeCodeFile(index)}>
                               <X className="h-4 w-4" />
                            </Button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <div className="flex items-center gap-2">
                    <FormControl>
                      <Input
                        placeholder="e.g., React, AI, GameDev"
                        {...field}
                      />
                    </FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSuggestTags}
                      disabled={isSuggesting}
                      className="shrink-0"
                    >
                      {isSuggesting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Wand2 className="h-4 w-4" />
                      )}
                      <span className="ml-2 hidden sm:inline">
                        {isSuggesting ? 'Thinking...' : 'Suggest Tags'}
                      </span>
                    </Button>
                  </div>
                  <FormDescription>
                    Comma-separated tags to help others discover your project.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="collaborators"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Collaborators</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., johnsmith, alexray"
                        {...field}
                      />
                    </FormControl>
                  <FormDescription>
                    Add collaborators by their username, separated by commas.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          Share Project
        </Button>
      </form>
    </Form>
  );
}
