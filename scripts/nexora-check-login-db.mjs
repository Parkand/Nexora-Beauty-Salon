import postgres from 'postgres';

const hints = {
  '28P01': 'Check the password of nexora_beauty_app.',
  '28000': 'Check the application role and PostgreSQL authentication settings.',
  '3D000': 'The nexora_beauty_salon database was not found on this instance.',
  '42P01': 'A required login table is missing; check the applied migrations.',
  '42501': 'The application role lacks a required login read permission.',
  ECONNREFUSED: 'Check the local PostgreSQL service and port.',
  CONNECT_TIMEOUT: 'The connection timed out; check the local PostgreSQL service and port.',
};

let sql;
try {
  const url = process.env.NEXORA_DATABASE_URL;
  if (!url) throw new Error('Missing configuration');
  sql = postgres(url, { max: 1, connect_timeout: 5 });
  await sql.begin('read only', async tx => {
    await tx`set local statement_timeout to '5s'`;
    await tx`select 1 from salon.local_credentials, salon.local_sessions,
      salon.login_limits, salon.user_accounts, salon.customers, salon.staff,
      salon.staff_branch_roles, salon.role_permissions, salon.branch_staff,
      salon.branches limit 0`;
  });
  console.log('DATABASE CHECK PASSED (read only).');
} catch (error) {
  const code = error?.code;
  const hint = Object.hasOwn(hints, code) ? hints[code] : 'Check the local PostgreSQL configuration.';
  console.error(`DATABASE CHECK FAILED. ${hint} No connection string was printed.`);
  process.exitCode = 1;
} finally {
  if (sql) await sql.end({ timeout: 1 });
}
