// functions/api/admin/media.js
import { requireAdmin } from '../_auth.js';

export async function onRequestGet(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const res = await context.env.DB.prepare('SELECT * FROM media ORDER BY created_at DESC').all();
  return Response.json({ media: res.results || [] });
}

export async function onRequestPost(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const form = await context.request.formData();
  const file = form.get('file');
  const altText = form.get('alt_text') || '';
  if (!file) return Response.json({ error: 'No file provided' }, { status: 400 });

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const r2Key = `uploads/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}-${safeName}`;
  await context.env.MEDIA.put(r2Key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type }
  });

  const baseUrl = (context.env.PUBLIC_MEDIA_BASE_URL || '').replace(/\/$/, '');
  const publicUrl = baseUrl ? `${baseUrl}/${r2Key}` : `/media/${r2Key}`;
  const res = await context.env.DB.prepare(
    'INSERT INTO media (r2_key, public_url, alt_text, mime_type, size_bytes) VALUES (?, ?, ?, ?, ?)'
  ).bind(r2Key, publicUrl, altText, file.type, file.size).run();

  return Response.json({ ok: true, id: res.meta.last_row_id, public_url: publicUrl, r2_key: r2Key });
}

export async function onRequestDelete(context) {
  if (!(await requireAdmin(context))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(context.request.url);
  const id = url.searchParams.get('id');
  const row = await context.env.DB.prepare('SELECT r2_key FROM media WHERE id = ?').bind(id).first();
  if (row) {
    await context.env.MEDIA.delete(row.r2_key);
    await context.env.DB.prepare('DELETE FROM media WHERE id = ?').bind(id).run();
  }
  return Response.json({ ok: true });
}
