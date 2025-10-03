import { users, projects, posts } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProfileClientPage } from '@/components/profile/profile-client-page';
import type { Post, Project } from '@/lib/definitions';

export default function ProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const user = users.find((u) => u.username === params.username);

  if (!user) {
    notFound();
  }
  
  const userProjects = projects.filter(p => p.author.id === user.id);
  const userPosts = posts.filter(p => p.author.id === user.id);

  const userFeed: (Project | Post)[] = [...userProjects, ...userPosts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return <ProfileClientPage user={user} userFeed={userFeed} />;
}
