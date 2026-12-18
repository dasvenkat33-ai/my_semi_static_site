// functions/api/public/rates.js
export async function refreshRatesFromApi(env) {
  const db = env.DB;
  const baseRow = await db.prepare("SELECT value FROM site_settings WHERE key = 'base_currency'").first();
  const activeRow = await db.prepare("SELECT value FROM site_settings WHERE key = 'active_currencies'").first();
  const base = baseRow ? baseRow.value : 'AED';
  const active = activeRow ? JSON.parse(activeRow.value) : ['AED', 'USD', 'QAR', 'INR', 'EUR', 'GBP'];

  if (!env.FX_API_KEY) {
    return { refreshed: false, reason: 'FX_API_KEY not configured; serving cached rates' };
  }

  const endpoint = `${env.FX_API_BASE_URL || 'https://v6.exchangerate-api.com/v6'}/${env.FX_API_KEY}/latest/${base}`;
  const res = await fetch(endpoint);
  if (!res.ok) throw new Error(`FX API HTTP ${res.status}`);
  const data = await res.json();
  const ratesMap = data.conversion_rates || data.rates;
  if (!ratesMap) throw new Error('Invalid FX API response payload');

  const now = new Date().toISOString();
  const stmt = db.prepare('INSERT OR REPLACE INTO currency_rates (base_currency, target_currency, rate, fetched_at) VALUES (?, ?, ?, ?)');
  const batch = [];
  for (const code of active) {
    if (ratesMap[code] !== undefined) {
      batch.push(stmt.bind(base, code, Number(ratesMap[code]), now));
    }
  }
  if (batch.length > 0) await db.batch(batch);
  return { refreshed: true, updated_at: now, count: batch.length };
}

export async function onRequestGet(context) {
  const db = context.env.DB;
  const baseRow = await db.prepare("SELECT value FROM site_settings WHERE key = 'base_currency'").first();
  const cacheHrsRow = await db.prepare("SELECT value FROM site_settings WHERE key = 'fx_cache_hours'").first();
  const base = baseRow ? baseRow.value : 'AED';
  const cacheHours = Number(cacheHrsRow ? cacheHrsRow.value : 6);

  let rows = await db.prepare("SELECT target_currency, rate, fetched_at FROM currency_rates WHERE base_currency = ?").bind(base).all();
  const list = rows.results || [];
  const newest = list.length ? new Date(list[0].fetched_at).getTime() : 0;
  const isStale = !newest || (Date.now() - newest) > cacheHours * 3600 * 1000;

  let syncStatus = 'cached';
  if (isStale) {
    try {
      const r = await refreshRatesFromApi(context.env);
      if (r.refreshed) {
        rows = await db.prepare("SELECT target_currency, rate, fetched_at FROM currency_rates WHERE base_currency = ?").bind(base).all();
        syncStatus = 'refreshed';
      } else {
        syncStatus = 'fallback_cached';
      }
    } catch (e) {
      syncStatus = 'fallback_stale';
    }
  }

  return Response.json({
    base_currency: base,
    rates: rows.results || [],
    sync_status: syncStatus
  });
}
