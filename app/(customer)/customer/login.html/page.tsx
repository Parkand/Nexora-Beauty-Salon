import { redirect } from 'next/navigation';
import { session } from '@/lib/nexora-local';
import { LoginView } from './LoginView';

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const auth = await session().then(
    user => ({ user, unavailable: false }),
    () => {
      console.error('Nexora login: session lookup failed');
      return { user: undefined, unavailable: true };
    },
  );
  if (auth.user) redirect(auth.user.staff_id ? '/panel/pos.html' : '/customer/my-orders.html');
  const { error } = await searchParams;
  return <LoginView error={auth.unavailable ? 'unavailable' : error} />;
}
