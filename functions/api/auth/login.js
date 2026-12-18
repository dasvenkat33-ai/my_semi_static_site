// functions/api/auth/login.js
import { signToken, hashPassword } from '../_auth.js';

export async function onRequestPost(context) {
  try {
    const { email, password } = await context.request.json();
    if (!email || !password) {
      return Response.json({ error: 'Email and password required' }, { status: 400 });
    }
    const db = context.env.DB;
    // Bootstrap default admin if users table is empty
    const countRow = await db.prepare('SELECT COUNT(*) as cnt FROM users').first();
    if (countRow && countRow.cnt === 0) {
      const bootPass = context.env.ADMIN_BOOTSTRAP_PASSWORD || 'RetajAdmin@2026';
      const bootHash = await hashPassword(bootPass);
      await db.prepare('INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)')
        .bind('md@retajtrading.com', bootHash, 'admin').run();
    }

    const user = await db.prepare('SELECT * FROM users WHERE email = ?').bind(email.trim().toLowerCase()).first();
    const inputHash = await hashPassword(password);
    if (!user || user.password_hash !== inputHash) {
      return Response.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = await signToken({ uid: user.id, email: user.email, role: user.role, exp: Date.now() + 86400000 }, context.env.SESSION_SECRET);
    return new Response(JSON.stringify({ ok: true, email: user.email }), {
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `retaj_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`
      }
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
