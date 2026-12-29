export async function onRequestGet({ request, env }) {
  const h = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
  const a = request.headers.get('X-Anahtar') || '';
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(a));
  const hex = [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  const r = await env.SAYAC.prepare("SELECT v FROM ayar WHERE a='anahtar'").first();
  if (!r || r.v !== hex) return Response.json({ hata: 'yetki yok' }, { status: 403, headers: h });
  const g = +new URL(request.url).searchParams.get('g') || 0;
  const bas = g > 0 ? new Date(Date.now() + 3 * 36e5 - (g - 1) * 864e5).toISOString().slice(0, 10) : '0000';
  const [x, y, z] = await env.SAYAC.batch([
    env.SAYAC.prepare('SELECT k,e,SUM(n) n FROM sayi WHERE gun>=? GROUP BY k,e').bind(bas),
    env.SAYAC.prepare("SELECT s,SUM(n) n FROM sayi WHERE gun>=? AND e='link' GROUP BY s").bind(bas),
    env.SAYAC.prepare("SELECT gun,SUM(n) n FROM sayi WHERE gun>=? AND e='link' GROUP BY gun ORDER BY gun DESC LIMIT 31").bind(bas)]);
  return Response.json({ sarki: x.results, kaynak: y.results, gun: z.results }, { headers: h });
}
