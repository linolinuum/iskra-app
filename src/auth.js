export const MOCK_SESSION_KEY = 'ideas-app:mock-session:v1';
export const DEMO_LOGIN = 'iskra';
export const DEMO_PASSWORD = 'iskra2026';

export function readMockSession(storage) {
  const raw = storage.getItem(MOCK_SESSION_KEY);
  if (raw === null) return false;

  try {
    const session = JSON.parse(raw);
    return session?.authenticated === true && session?.username === DEMO_LOGIN;
  } catch {
    return false;
  }
}

export function startMockSession(storage, login, password) {
  if (!login.trim() || !password.trim()) return false;
  if (login.trim() !== DEMO_LOGIN || password !== DEMO_PASSWORD) return false;

  storage.setItem(MOCK_SESSION_KEY, JSON.stringify({ authenticated: true, username: DEMO_LOGIN }));
  return true;
}

export function endMockSession(storage) {
  storage.removeItem(MOCK_SESSION_KEY);
}
