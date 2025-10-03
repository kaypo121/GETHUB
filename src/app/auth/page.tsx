import { AuthForm } from '@/components/auth/auth-form';

export default function AuthenticationPage() {
  return (
    <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
      <AuthForm />
    </div>
  );
}
