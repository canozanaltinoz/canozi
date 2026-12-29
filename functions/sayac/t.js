// Isimsiz tiklama sayaci: IP, isim veya cihaz bilgisi kaydedilmez, yalnizca gunluk sayi tutulur.
const OLAY = ['link', 'ic', 'yt', 'sp', 'soz', 'bk'], KAYNAK = ['ig', 'fb', 'diger'];
const yok = () => new Response(null, { status: 204 });
export async function onRequestPost({ request, env }) {
  try {
    const host = new URL(request.url).host, o = request.headers.get('Origin');
    if (!o || new URL(o).host !== host) return yok();
    if (/bot|crawl|spider|slurp|headless|preview|facebookexternalhit/i.test(request.headers.get('User-Agent') || '')) return yok();
    const t = await request.text();
    if (t.length > 200) return yok();
    const { k, e, s } = JSON.parse(t);
    if (typeof k !== 'string' || !/^[a-z0-9-]{1,60}$/.test(k) || !OLAY.includes(e) || !KAYNAK.includes(s)) return yok();
    const gun = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
    await env.SAYAC.prepare(
      `INSERT INTO sayi (gun,k,e,s,n) SELECT ?1,?2,?3,?4,1 WHERE (SELECT COUNT(*) FROM sayi WHERE gun=?1) < 3000
       ON CONFLICT(gun,k,e,s) DO UPDATE SET n=n+1`).bind(gun, k, e, s).run();
  } catch (_) {}
  return yok();
}
