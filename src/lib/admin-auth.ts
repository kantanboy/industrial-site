const ADMIN_USER = 'admin';
const ADMIN_PASS = 'indauto2026';

export function validateAdminToken(token: string | null): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, 'base64').toString();
    const [username, timestamp] = decoded.split(':');
    const age = Date.now() - parseInt(timestamp);
    return username === ADMIN_USER && age < 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export function createToken(): string {
  return Buffer.from(`${ADMIN_USER}:${Date.now()}`).toString('base64');
}

export function validateCredentials(username: string, password: string): boolean {
  return username === ADMIN_USER && password === ADMIN_PASS;
}
