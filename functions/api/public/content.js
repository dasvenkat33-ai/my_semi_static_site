// functions/api/public/content.js
export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const slug = url.searchParams.get('slug') || 'home';
  const db = context.env.DB;

  const page = await db.prepare("SELECT * FROM pages WHERE slug = ? AND status = 'published'").bind(slug).first();
  const navPages = await db.prepare("SELECT slug, nav_label, nav_order FROM pages WHERE status = 'published' AND show_in_nav = 1 ORDER BY nav_order ASC").all();
  const settingsRows = await db.prepare("SELECT key, value FROM site_settings").all();

  const settings = {};
  for (const r of (settingsRows.results || [])) {
    if (r.key === 'banking_details') continue; // Never expose banking unless show_banking_public is true
    settings[r.key] = r.value;
  }
  if (settings.show_banking_public === 'true') {
    const bankRow = await db.prepare("SELECT value FROM site_settings WHERE key = 'banking_details'").first();
    if (bankRow) settings.banking_details = bankRow.value;
  }

  let sections = [];
  if (page) {
    const secRes = await db.prepare("SELECT id, section_type, title, sort_order, content_json FROM page_sections WHERE page_id = ? AND is_visible = 1 ORDER BY sort_order ASC").bind(page.id).all();
    sections = (secRes.results || []).map(s => ({ ...s, content: JSON.parse(s.content_json) }));
  }

  return Response.json({
    page,
    sections,
    nav: navPages.results || [],
    settings
  }, {
    headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300' }
  });
}
