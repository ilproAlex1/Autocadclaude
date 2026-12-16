/* Misure Forme: l'app funziona anche senza internet.
   - la pagina (index.html): prima si prova online (così arrivano gli aggiornamenti), se non risponde entro pochi
     secondi o non c'è rete si usa la copia salvata;
   - icone e manifest: la copia salvata, aggiornata in sottofondo;
   - i file di Firebase (gstatic, con la versione nell'indirizzo): una volta scaricati restano salvati.
   I dati (cartelle, Sal, disegni) non passano di qui: stanno sul dispositivo e si inviano quando torna la rete. */
const CACHE = 'misure-forme-v1';
const FB = 'https://www.gstatic.com/firebasejs/12.12.0/';
const SHELL = ['./', 'manifest.webmanifest', 'icone/metro-48.png', 'icone/metro-180.png', 'icone/metro-192.png', 'icone/metro-512.png'];
const SDK = ['app', 'auth', 'firestore'].map(x => FB + 'firebase-' + x + '.js');

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(SHELL);
    await Promise.all(SDK.map(u => c.add(u).catch(() => {})));   // se Firebase non si scarica adesso, si salva al primo uso
  }));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const isPage = (req, url) => req.mode === 'navigate' || url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname);

async function pageFirstOnline(req){
  const c = await caches.open(CACHE);
  const net = fetch(req).then(r => { if(r.ok) c.put('./', r.clone()); return r; });
  net.catch(() => {});
  const late = new Promise(res => setTimeout(res, 4000));   // rete lentissima: intanto si apre la copia
  try{
    const r = await Promise.race([net, late.then(() => null)]);
    if(r) return r;
  }catch(e){}
  const saved = await c.match('./');
  return saved || net;
}
async function savedFirst(req, refresh){
  const c = await caches.open(CACHE), saved = await c.match(req, {ignoreSearch:true});
  const net = fetch(req).then(r => { if(r.ok) c.put(req, r.clone()); return r; });
  if(saved){ if(refresh) net.catch(() => {}); return saved; }
  return net;
}

self.addEventListener('fetch', e => {
  const req = e.request; if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(isPage(req, url)) e.respondWith(pageFirstOnline(req));
  else if(url.href.startsWith(FB)) e.respondWith(savedFirst(req, false));
  else if(url.origin === location.origin) e.respondWith(savedFirst(req, true));
});
