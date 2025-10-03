'use client';

import { useState } from 'react';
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
import { Chrome, Github } from 'lucide-react';
import Link from 'next/link';
import { auth } from '@/lib/firebase';
import {
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
} from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function AuthForm() {
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const toggleView = () => setIsLoginView(!isLoginView);

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    if (isLoading) return;

    setIsLoading(true);
    const authProvider =
      provider === 'google'
        ? new GoogleAuthProvider()
        : new GithubAuthProvider();

    try {
      const result = await signInWithPopup(auth, authProvider);
      if (result.user) {
        toast({
          title: 'Success!',
          description: `Signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)
            }.`,
        });
        router.push('/');
      }
    } catch (error: any) {
      console.error('Social login error:', error);

      // Handle specific error cases
      if (error.code === 'auth/cancelled-popup-request') {
        toast({
          variant: 'destructive',
          title: 'Login Cancelled',
          description: 'The login popup was closed. Please try again.',
        });
      } else if (error.code === 'auth/popup-blocked') {
        toast({
          variant: 'destructive',
          title: 'Popup Blocked',
          description: 'Please allow popups for this site and try again.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Authentication Failed',
          description: 'There was an issue signing you in. Please try again.',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-[400px]">
      {isLoginView ? (
        <>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-2xl">
              Sign in to DevShare
            </CardTitle>
            <CardDescription>
              Welcome back! Please enter your details.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 w-full">
              <Button
                variant="outline"
                onClick={() => handleSocialLogin('github')}
                disabled={isLoading}
              >
                <Github className="mr-2 h-4 w-4" />
                {isLoading ? 'Loading...' : 'GitHub'}
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading}
              >
                <Chrome className="mr-2 h-4 w-4" />
                {isLoading ? 'Loading...' : 'Google'}
              </Button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="#"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <Input id="password" type="password" />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button className="w-full">Sign In</Button>
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Button
                variant="link"
                size="sm"
                className="p-0 h-auto"
                onClick={toggleView}
              >
                Sign up
              </Button>
            </p>
          </CardFooter>
        </>
      ) : (
        <>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-2xl">
              Create an account
            </CardTitle>
            <CardDescription>
              Join the community and start sharing your work.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Jane Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-signup">Email</Label>
              <Input
                id="email-signup"
                type="email"
                placeholder="m@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password-signup">Password</Label>
              <Input id="password-signup" type="password" />
            </div>
            <p className="pt-2 text-center text-xs text-muted-foreground">
              By signing up, you agree to our{' '}
              <Link href="#" className="underline hover:text-primary">
                Terms of Service
              </Link>
              .
            </p>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button className="w-full">Create Account</Button>
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Button
                variant="link"
                size="sm"
                className="p-0 h-auto"
                onClick={toggleView}
              >
                Sign in
              </Button>
            </p>
          </CardFooter>
        </>
      )}
    </Card>
  );
}
