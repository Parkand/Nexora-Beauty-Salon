import postgres from 'postgres';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

let connection: ReturnType<typeof postgres> | undefined;
export function db() {
  const url = process.env.NEXORA_DATABASE_URL;
  if (!url) throw new Error('NEXORA_DATABASE_URL is missing');
  const parsed = new URL(url);
  if (!['postgresql:', 'postgres:'].includes(parsed.protocol) || decodeURIComponent(parsed.username) !== 'nexora_beauty_app' || parsed.pathname !== '/nexora_beauty_salon') throw new Error('Unexpected database target');
  return connection ??= postgres(url, { max: 5, idle_timeout: 20, connect_timeout: 5 });
}
export const cookieName = 'nexora_local_session';
export const digest = (token: string) => createHash('sha256').update(token).digest('hex');
export const newToken = () => randomBytes(32).toString('hex');
export async function checkPassword(password: string, stored?: string) {
  const [salt, hash] = (stored ?? `${'0'.repeat(32)}:${'0'.repeat(128)}`).split(':');
  const calculated = await new Promise<Buffer>((resolve, reject) => scrypt(password, Buffer.from(salt,'hex'), 64, (e, key) => e ? reject(e) : resolve(key)));
  return timingSafeEqual(calculated, Buffer.from(hash,'hex')) && !!stored;
}
export const currentToken = async () => (await cookies()).get(cookieName)?.value;
export type Account = { id: string, customer_id: string|null, staff_id: string|null, username: string };
export async function session() {
  const token = await currentToken();
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return undefined;
  const [account] = await db()<Account[]>`select a.id,a.customer_id,a.staff_id,c.username from salon.local_sessions s join salon.user_accounts a on a.id=s.account_id join salon.local_credentials c on c.account_id=a.id left join salon.customers u on u.id=a.customer_id left join salon.staff t on t.id=a.staff_id where token_digest=${digest(token)} and expires_at>now() and a.state='active' and coalesce(u.active,t.active,false)`;
  return account as Account|undefined;
}
export const uuid = (value: string) => /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
export function branchAccess(sql: ReturnType<typeof postgres>, staff: string|null, permission: string) {
  return sql`select r.branch_id from salon.staff_branch_roles r join salon.role_permissions p on p.role_code=r.role_code join salon.branch_staff bs on bs.staff_id=r.staff_id and bs.branch_id=r.branch_id join salon.branches b on b.id=r.branch_id where r.staff_id=${staff} and bs.active and b.active and p.permission_code=${permission}`;
}
