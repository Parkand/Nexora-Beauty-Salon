import { redirect } from 'next/navigation';
import { session } from '@/lib/nexora-local';
import { LoginView } from './LoginView';

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await session();
  if (user) redirect(user.staff_id ? '/panel/pos.html' : '/customer/my-orders.html');
  const { error } = await searchParams;
  return <LoginView error={error} />;
}
