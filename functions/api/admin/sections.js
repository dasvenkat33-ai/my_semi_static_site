// functions/api/admin/sections.js
import { requireAdmin } from '../_auth.js';

export async function onRequestGet(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(context.request.url);
  const pageId = url.searchParams.get('page_id');
  const res = await context.env.DB.prepare('SELECT * FROM page_sections WHERE page_id = ? ORDER BY sort_order ASC').bind(pageId).all();
  return Response.json({ sections: res.results || [] });
}

export async function onRequestPost(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const { page_id, section_type, title, sort_order = 1, is_visible = 1, content_json } = await context.request.json();
  const jsonStr = typeof content_json === 'string' ? content_json : JSON.stringify(content_json);
  const res = await context.env.DB.prepare(
    'INSERT INTO page_sections (page_id, section_type, title, sort_order, is_visible, content_json) VALUES (?, ?, ?, ?, ?, ?)'
  ).bind(page_id, section_type, title, sort_order, is_visible ? 1 : 0, jsonStr).run();
  return Response.json({ ok: true, id: res.meta.last_row_id });
}

export async function onRequestPut(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, section_type, title, sort_order, is_visible, content_json } = await context.request.json();
  const jsonStr = typeof content_json === 'string' ? content_json : JSON.stringify(content_json);
  await context.env.DB.prepare(
    'UPDATE page_sections SET section_type=?, title=?, sort_order=?, is_visible=?, content_json=?, updated_at=CURRENT_TIMESTAMP WHERE id=?'
  ).bind(section_type, title, sort_order, is_visible ? 1 : 0, jsonStr, id).run();
  return Response.json({ ok: true });
}

export async function onRequestDelete(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(context.request.url);
  const id = url.searchParams.get('id');
  await context.env.DB.prepare('DELETE FROM page_sections WHERE id = ?').bind(id).run();
  return Response.json({ ok: true });
}
