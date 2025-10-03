
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Bell, CreditCard, ExternalLink, Palette, Trash2, User, X } from 'lucide-react';
import { users } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  const currentUser = users[0];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl font-headline">
        Settings
      </h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <User className="h-5 w-5"/> Profile
              </CardTitle>
              <CardDescription>
                This is how others will see you on the site.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue={currentUser.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" defaultValue={currentUser.username} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  className="min-h-24"
                  defaultValue={currentUser.bio}
                />
              </div>
              <div className="space-y-2">
                <Label>Skills</Label>
                <div className="flex flex-wrap gap-2">
                  {currentUser.skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="gap-1.5 pr-1">
                      {skill}
                      <button className="rounded-full bg-background/50 p-0.5 text-muted-foreground hover:bg-background hover:text-foreground">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                  <Input placeholder="Add a skill..." className="h-8 max-w-32" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Palette className="h-5 w-5"/> Appearance
              </CardTitle>
              <CardDescription>
                Customize the look and feel of the app.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <h3 className="font-medium">Theme</h3>
                  <p className="text-sm text-muted-foreground">Select your preferred theme.</p>
                </div>
                <ThemeToggle />
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
               <CardTitle className="font-headline flex items-center gap-2">
                <Bell className="h-5 w-5"/> Notifications
              </CardTitle>
              <CardDescription>
                Manage how you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                  <h3 className="font-medium">Email Notifications</h3>
                  <p className="text-sm text-muted-foreground">Receive emails about mentions, new followers, and project comments.</p>
                </div>
                <Switch defaultChecked />
              </div>
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                  <h3 className="font-medium">In-app Notifications</h3>
                  <p className="text-sm text-muted-foreground">Show notifications for likes and new comments inside the app.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline text-destructive">Danger Zone</CardTitle>
              <CardDescription>
                These actions are permanent and cannot be undone.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <Button variant="destructive" className="w-full sm:w-auto">
                <Trash2 className="mr-2 h-4 w-4"/>
                Delete My Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
