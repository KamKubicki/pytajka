// Matches the private LAN ranges used for local dev play (phone joining over Wi-Fi).
const isLanIP = (host) =>
  /^192\.168\.\d+\.\d+$/.test(host) ||
  /^10\.\d+\.\d+\.\d+$/.test(host) ||
  /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(host);

// Backend URL: VITE_BACKEND_URL wins, otherwise same host as the page on port 3001
const getBackendURL = () => {
  const envUrl = import.meta.env.VITE_BACKEND_URL;
  if (envUrl) return envUrl.replace(/\/+$/, '');
  const currentHost = window.location.hostname;
  if (currentHost === 'localhost' || currentHost === '127.0.0.1' || isLanIP(currentHost)) {
    // Local dev: backend runs as its own dev server on a separate port.
    return currentHost === 'localhost' || currentHost === '127.0.0.1'
      ? 'http://localhost:3001'
      : `http://${currentHost}:3001`;
  }
  // Served behind a reverse proxy / single public hostname (e.g. Cloudflare Tunnel):
  // the backend is served from the same origin, not a separate port.
  return `${window.location.protocol}//${window.location.host}`;
};

export const SOCKET_URL = getBackendURL();

export const AVATARS = ['🧑', '👩', '👨', '🧒', '👦', '👧', '🧓', '👴', '👵', '🤵', '👰', '🤖'];

// Fixed answer colours shared with the TV screen
export const ANSWER_COLORS = ['#E63946', '#2A9DF4', '#F4B400', '#2EC27E'];
export const ANSWER_LETTERS = ['A', 'B', 'C', 'D'];

// Fallback colours for category tiles when the backend sends none
export const CATEGORY_FALLBACK_COLORS = ['#8B5CF6', '#06B6D4', '#F97316'];

export const letterFor = (index) =>
  ANSWER_LETTERS[index] ?? String.fromCharCode(65 + (Number(index) || 0));

export const isImageAvatar = (avatar) =>
  typeof avatar === 'string' && /^(data:image\/|https?:\/\/|blob:)/.test(avatar);
