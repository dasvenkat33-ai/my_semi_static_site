// functions/api/admin/pages.js
import { requireAdmin } from '../_auth.js';

export async function onRequestGet(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const pages = await context.env.DB.prepare('SELECT * FROM pages ORDER BY nav_order ASC').all();
  return Response.json({ pages: pages.results || [] });
}

export async function onRequestPost(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await context.request.json();
  const { slug, title, meta_description = '', nav_label, nav_order = 10, show_in_nav = 1, status = 'published' } = body;
  const res = await context.env.DB.prepare(
    'INSERT INTO pages (slug, title, meta_description, nav_label, nav_order, show_in_nav, status) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).bind(slug, title, meta_description, nav_label || title, nav_order, show_in_nav ? 1 : 0, status).run();
  return Response.json({ ok: true, id: res.meta.last_row_id });
}

export async function onRequestPut(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await context.request.json();
  const { id, slug, title, meta_description, nav_label, nav_order, show_in_nav, status } = body;
  await context.env.DB.prepare(
    'UPDATE pages SET slug=?, title=?, meta_description=?, nav_label=?, nav_order=?, show_in_nav=?, status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?'
  ).bind(slug, title, meta_description, nav_label, nav_order, show_in_nav ? 1 : 0, status, id).run();
  return Response.json({ ok: true });
}

export async function onRequestDelete(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(context.request.url);
  const id = url.searchParams.get('id');
  await context.env.DB.prepare('DELETE FROM pages WHERE id = ?').bind(id).run();
  return Response.json({ ok: true });
}
