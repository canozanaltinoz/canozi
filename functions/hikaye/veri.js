const h = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
async function yetkili(request, env) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(request.headers.get('X-Anahtar') || ''));
  const hex = [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  const r = await env.SAYAC.prepare("SELECT v FROM ayar WHERE a='anahtar'").first();
  return !!r && r.v === hex;
}
const liste = async env => Response.json((await env.SAYAC.prepare('SELECT * FROM hikaye ORDER BY no').all()).results, { headers: h });
const red = (hata, status) => Response.json({ hata }, { status, headers: h });
const SURUM = ['klipli', 'resimli'];

export async function onRequestGet({ request, env }) {
  if (!await yetkili(request, env)) return red('yetki yok', 403);
  return liste(env);
}

// {no, surum}: paylaşıldı olarak işaretler. {no, geri:{tarih,surum}}: son işaretlemeyi geri alır.
export async function onRequestPost({ request, env }) {
  if (!await yetkili(request, env)) return red('yetki yok', 403);
  let g;
  try { g = await request.json(); } catch { return red('bozuk istek', 400); }
  if (!g || !Number.isInteger(g.no)) return red('bozuk istek', 400);
  let tarih, surum;
  if (g.geri) {
    tarih = g.geri.tarih ?? null; surum = g.geri.surum ?? null;
    if ((tarih !== null && !/^\d{4}-\d\d-\d\d( \d\d:\d\d(:\d\d)?)?$/.test(tarih)) || (surum !== null && !SURUM.includes(surum))) return red('bozuk istek', 400);
  } else {
    if (!SURUM.includes(g.surum)) return red('sürüm seçilmedi', 400);
    surum = g.surum;
    tarih = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 19).replace('T', ' ');
  }
  const r = await env.SAYAC.prepare('UPDATE hikaye SET tarih=?, surum=? WHERE no=?').bind(tarih, surum, g.no).run();
  if (!r.meta.changes) return red('şarkı yok', 404);
  return liste(env);
}
