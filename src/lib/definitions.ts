export type User = {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio: string;
  skills: string[];
  hasStories?: boolean;
};

export type File = {
  type: 'file';
  name: string;
  content: string;
};

export type Directory = {
  type: 'directory';
  name: string;
  children: FileSystemNode[];
};

export type FileSystemNode = File | Directory;

export type Project = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  videoThumbnailUrl: string;
  files: FileSystemNode[];
  tags: string[];
  author: User;
  collaborators?: User[];
  likes: number;
  comments: number;
  createdAt: string;
};

export type Post = {
  id: string;
  author: User;
  content: string;
  videoUrl?: string;
  likes: number;
  comments: number;
  createdAt: string;
};

export type Notification = {
  id: string;
  type: 'like' | 'comment' | 'follow';
  user: User;
  project?: Project;
  comment_preview?: string;
  createdAt: string;
  read: boolean;
};
