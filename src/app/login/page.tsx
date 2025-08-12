
import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import { LoginPage as AuthForm } from '@/components/auth/login-page';

export default async function LoginPage() {
  const user = await getUser();

  if (user) {
    redirect('/dashboard');
  }

  return <AuthForm />;
}
