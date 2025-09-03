import { api } from '../../lib/api';

export async function register(payload: {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  university_name: string;
  gender: string;
  year_joined: number | string;
}) {
  const body = new URLSearchParams();
  Object.entries(payload).forEach(([k, v]) => body.append(k, String(v)));
  return api.post('/auth/register', body, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
}