
import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import { LoginPage } from '@/components/auth/login-page';

export default async function Page() {
  const user = await getUser();

  if (user) {
    redirect('/dashboard');
  }

  return <LoginPage />;
}
