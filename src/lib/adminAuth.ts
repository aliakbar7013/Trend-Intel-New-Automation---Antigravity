import crypto from 'crypto';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'ti_admin_session';

export function getAdminEmail(): string {
  return process.env.ADMIN_EMAIL || 'mohdaliakbar404@gmail.com';
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'Aliakbar@7013';
}

export function signSessionToken(): string {
  return crypto
    .createHmac('sha256', getAdminPassword())
    .update('trendintel-admin-verified')
    .digest('hex');
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return token === signSessionToken();
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
