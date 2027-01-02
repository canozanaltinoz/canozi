const S = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>CanOzi – Hikaye sırası</title><style>
*{box-sizing:border-box}body{margin:0;background:#0d0b09;color:#f3eadb;font:16px/1.45 system-ui,sans-serif}main{max-width:720px;margin:auto;padding:22px 16px 50px}h1{font-size:22px;margin:0 0 14px;color:#e8c070}h2{font-size:21px;margin:2px 0 4px}p{color:#b9a988;font-size:14px;margin:0 0 10px}
.k{background:#1a1611;border:1px solid #4a3c22;border-radius:18px;padding:16px;margin-bottom:20px}.s{font-size:16px;color:#f3eadb;margin:0 0 12px}
button{font:inherit;color:inherit;cursor:pointer}.b{display:grid;gap:8px}.b button{min-height:48px;border-radius:12px;border:1px solid #4a3c22;background:none;font-weight:600}.b button.ok,.v button[aria-pressed=true]{background:#e8c070;color:#14100a}.v{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0 8px}.v button,.p{min-height:48px;border-radius:12px;border:1px solid #4a3c22;background:none;font-weight:600}.p{width:100%;border-color:#e8c070;color:#e8c070}.p:disabled{opacity:.45;cursor:default}.m{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 14px;color:#f3eadb}.m button{min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #4a3c22;background:none}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{padding:4px 6px;text-align:left;border-bottom:1px solid #2a2218}th{font-size:13px;color:#b9a988}td:first-child{width:34px;color:#b9a988}td:last-child{white-space:nowrap;font-size:14px}td small{display:block;color:#b9a988}td button{background:none;border:0;padding:8px 0;min-height:44px;text-align:left;width:100%}tr.n td{background:#2b2214}tr.n td button{color:#e8c070;font-weight:700}
:focus-visible{outline:2px solid #e8c070;outline-offset:2px}</style></head><body><main><h1>Hikaye sırası</h1><div id="c"><p>Yükleniyor…</p></div></main><script>
const ls={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let A=location.hash.slice(1)||ls.g('sayac')||'';if(location.hash){ls.s('sayac',A);history.replaceState(null,'','/hikaye')}
const c=document.getElementById('c'),E=(t,x,k)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(k)e.className=k;return e};
const tar=t=>t?t.slice(0,10).split('-').reverse().join('.'):'';
let L=[],sec=null,ver=null,verNo=0,son=null,hata='',mesgul=false;
async function yolla(g,x,geri){if(mesgul)return;mesgul=true;hata='';const once={no:x.no,ad:x.ad,tarih:x.tarih,surum:x.surum};ciz();
try{const r=await fetch('/hikaye/veri',{method:'POST',headers:{'X-Anahtar':A,'Content-Type':'application/json'},body:JSON.stringify(g)});if(!r.ok)throw 0;L=await r.json();son=geri?null:once;sec=null;verNo=0}catch(e){hata='Kaydedilemedi, tekrar dene.'}
mesgul=false;ciz();scrollTo({top:0,behavior:'smooth'})}
const sira=()=>{const p=L.filter(x=>x.tarih).sort((a,b)=>a.tarih<b.tarih?1:-1)[0];let i=p?L.indexOf(p):-1;do{i=(i+1)%L.length}while(L[i].atla);return L[i]};
function ciz(){const n=sira(),x=sec||n;if(verNo!==x.no){verNo=x.no;ver=x.surum=='klipli'&&x.resimli?'resimli':x.surum=='resimli'||!x.resimli?'klipli':null}c.textContent='';
if(son){const m=E('p',son.ad+' kaydedildi ✓','m'),g=E('button','Geri al');g.disabled=mesgul;g.onclick=()=>yolla({no:son.no,geri:{tarih:son.tarih,surum:son.surum}},son,true);m.append(g);c.append(m)}
const k=E('div',null,'k');k.append(E('p',x===n?'Sıradaki şarkı':'Seçtiğin şarkı'),E('h2',x.no+'. '+x.ad),E('p',(x.resimli?'Resimlisi var':'Resimlisi yok')+(x.tarih?' · Son: '+tar(x.tarih)+(x.surum?' ('+x.surum+')':''):'')),E('p',x.soz,'s'));
const b=E('div',null,'b');for(const [ad,v] of [['Sözü kopyala',x.soz],['Linki kopyala','https://link.canozi.com.tr/#'+x.k],['Çıkartma başlığını kopyala',x.sp?"YOUTUBE VE SPOTIFY'DA DİNLE":"YOUTUBE'DA DİNLE"]]){const t=E('button',ad);t.onclick=async()=>{try{await navigator.clipboard.writeText(v);t.textContent='Kopyalandı ✓';t.className='ok'}catch(e){prompt('Elle kopyala',v)}setTimeout(()=>{t.textContent=ad;t.className=''},1500)};b.append(t)}k.append(b);
const V=E('div',null,'v'),P=E('button',mesgul?'Kaydediliyor…':ver?'Paylaştım':'Önce klipli mi resimli mi seç','p');for(const [v,ad] of [['klipli','Klipli'],['resimli','Klipsiz (resimli)']]){const t=E('button',ad);t.setAttribute('aria-pressed',ver==v);t.onclick=()=>{ver=v;ciz()};V.append(t)}
P.disabled=mesgul||!ver;P.onclick=()=>yolla({no:x.no,surum:ver},x);k.append(V,P);if(hata)k.append(E('p',hata));
const T=E('table'),h=E('tr');for(const y of ['No','Şarkı','Son paylaşım'])h.append(E('th',y));T.append(h);
for(const y of L){const r=E('tr',null,y===n?'n':''),d=E('td'),t=E('button',y.ad),z=E('td',tar(y.tarih)||'–');t.onclick=()=>{sec=y;ciz();scrollTo({top:0,behavior:'smooth'})};d.append(t);if(y.surum)z.append(E('small',y.surum));r.append(E('td',y.no),d,z);T.append(r)}
c.append(k,T)}
(async()=>{let r;try{r=await fetch('/hikaye/veri',{headers:{'X-Anahtar':A}})}catch(e){c.innerHTML='<p>Bağlantı kurulamadı, sayfayı yenile.</p>';return}
if(r.status==403){c.innerHTML='<p>Bu sayfa gizli. Sana verilen özel linkle aç.</p>';return}if(!r.ok){c.innerHTML='<p>Liste şu an alınamadı, birazdan yeniden dene.</p>';return}
ls.s('sayma','1');L=await r.json();ciz()})();
</script></body></html>`;
export const onRequestGet = () => new Response(S, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer' } });
