// functions/api/admin/settings.js
import { requireAdmin } from '../_auth.js';
import { refreshRatesFromApi } from '../public/rates.js';

export async function onRequestGet(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const rows = await context.env.DB.prepare('SELECT key, value FROM site_settings').all();
  const settings = {};
  for (const r of (rows.results || [])) settings[r.key] = r.value;
  return Response.json({ settings });
}

export async function onRequestPut(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const updates = await context.request.json();
  const stmt = context.env.DB.prepare('INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)');
  const batch = Object.entries(updates).map(([k, v]) => stmt.bind(k, typeof v === 'string' ? v : JSON.stringify(v)));
  if (batch.length) await context.env.DB.batch(batch);
  return Response.json({ ok: true });
}

export async function onRequestPost(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const result = await refreshRatesFromApi(context.env);
    return Response.json({ ok: true, ...result });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 502 });
  }
}
