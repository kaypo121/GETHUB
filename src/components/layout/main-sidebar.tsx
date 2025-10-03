'use client';

import {
  Compass,
  Home,
  User,
  Bell,
  PlusSquare,
  Settings,
  MessageSquare,
  LogIn,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users } from '@/lib/data';
import { auth } from '@/lib/firebase';
import type { User as AuthUser } from 'firebase/auth';
import { useEffect, useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const mockUser = users[0];

export function MainSidebar() {
  const pathname = usePathname();
  const [authUser, setAuthUser] = useState<AuthUser | null>(auth.currentUser);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      setAuthUser(user);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await auth.signOut();
  };

  const isLoggedIn = !!authUser;
  // Use mock user for profile link for now
  const profileUsername = mockUser.username;

  const menuItems = [
    { href: '/', label: 'Home', icon: Home, loggedIn: true },
    { href: '/explore', label: 'Explore', icon: Compass, loggedIn: true },
    {
      href: '/messages',
      label: 'Messages',
      icon: MessageSquare,
      loggedIn: true,
    },
    {
      href: '/notifications',
      label: 'Notifications',
      icon: Bell,
      loggedIn: true,
    },
    {
      href: `/profile/${profileUsername}`,
      label: 'Profile',
      icon: User,
      loggedIn: true,
    },
    { href: '/settings', label: 'Settings', icon: Settings, loggedIn: true },
    { href: '/auth', label: 'Login', icon: LogIn, loggedIn: false },
  ];

  return (
    <div className="flex h-full flex-col">
      <SidebarHeader className="p-4">
        <Logo />
      </SidebarHeader>

      <div className="flex-1 px-4">
        {isLoggedIn && (
          <Button asChild className="w-full" size="lg">
            <Link href="/submit">
              <PlusSquare className="mr-2 h-5 w-5" />
              New Project
            </Link>
          </Button>
        )}

        <SidebarMenu className="mt-6">
          {
            menuItems
              .filter(item => (isLoggedIn ? item.loggedIn : !item.loggedIn))
              .map(item => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))
          }
        </SidebarMenu>
      </div>

      {isLoggedIn && authUser && (
        <>
          <SidebarSeparator />
          <SidebarFooter className="p-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage
                  src={authUser.photoURL || mockUser.avatarUrl}
                  alt={authUser.displayName || mockUser.name}
                />
                <AvatarFallback>
                  {(authUser.displayName || mockUser.name).charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="truncate font-medium">
                  {authUser.displayName || mockUser.name}
                </p>
                <p className="truncate text-sm text-muted-foreground">
                  {authUser.email || `@${mockUser.username}`}
                </p>
              </div>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Logout</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </SidebarFooter>
        </>
      )}
    </div>
  );
}
