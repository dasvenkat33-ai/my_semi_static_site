// functions/api/_auth.js
export async function signToken(payload, secret) {
  const enc = new TextEncoder();
  const data = btoa(JSON.stringify(payload));
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret || 'dev-fallback-secret-change-in-prod'),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig)));
  return `${data}.${sigB64}`;
}

export async function verifyToken(token, secret) {
  if (!token || !token.includes('.')) return null;
  const [data, sigB64] = token.split('.');
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret || 'dev-fallback-secret-change-in-prod'),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const sigBytes = Uint8Array.from(atob(sigB64), c => c.charCodeAt(0));
  const ok = await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(data));
  if (!ok) return null;
  const payload = JSON.parse(atob(data));
  if (payload.exp && Date.now() > payload.exp) return null;
  return payload;
}

export async function requireAdmin(context) {
  const cookie = context.request.headers.get('Cookie') || '';
  const match = cookie.match(/retaj_session=([^;]+)/);
  if (!match) return null;
  return await verifyToken(decodeURIComponent(match[1]), context.env.SESSION_SECRET);
}

export async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}
