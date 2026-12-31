export async function onRequestGet({ request, env }) {
  const h = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(request.headers.get('X-Anahtar') || ''));
  const hex = [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  const r = await env.SAYAC.prepare("SELECT v FROM ayar WHERE a='anahtar'").first();
  if (!r || r.v !== hex) return Response.json({ hata: 'yetki yok' }, { status: 403, headers: h });
  return Response.json((await env.SAYAC.prepare('SELECT * FROM hikaye ORDER BY no').all()).results, { headers: h });
}
