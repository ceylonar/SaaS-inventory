
import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import { HomePage } from '@/components/landing/home-page';

export default async function Page() {
  const user = await getUser();

  if (user) {
    redirect('/dashboard');
  }

  return <HomePage />;
}
