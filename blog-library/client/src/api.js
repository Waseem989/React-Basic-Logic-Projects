import { mockRequest } from './mock/mockApi.js';

// Default: MOCK mode (static data, koi backend nahi chahiye).
// Real Express/MongoDB backend use karna ho to client/.env me:  VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const BASE = '/api';

const notifyAuthError = (status) => {
  if (status === 401 || status === 403) window.dispatchEvent(new CustomEvent('auth-error', { detail: status }));
};

export async function api(path, { method = 'GET', body } = {}) {
  if (USE_MOCK) {
    try {
      return await mockRequest(path, { method, body });
    } catch (e) {
      notifyAuthError(e.status);
      throw e;
    }
  }

  const token = localStorage.getItem('token');
  const res = await fetch(BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    notifyAuthError(res.status);
    throw new Error(data.message || 'Kuch galat ho gaya');
  }
  return data;
}
