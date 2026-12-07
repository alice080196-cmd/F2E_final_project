// PWA 加分：Vite build 完成時產生與實際雜湊檔名相符的 Service Worker。
// 不在 npm run dev 註冊，避免開發時的舊快取；不快取跨網域 Firebase 或訪客資料。
import {existsSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {createHash} from 'node:crypto';
export function offlineBuild(){return {name:'xingxu-offline',apply:'build',closeBundle(){
 const dist=resolve('dist');if(!existsSync(dist))return;
 function list(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(resolve(dir,e.name)):[resolve(dir,e.name)]);}
 // 預先快取主要 HTML、所有本機 JS/CSS、打包後的 assets、固定背景和網站圖示。
 const files=list(dist).map(f=>relative(dist,f).replaceAll('\\','/')).filter(f=>!f.startsWith('firebase/')&&!f.endsWith('.txt')&&(/\.(html|js|css|webmanifest|ico)$/.test(f)||/^assets\//.test(f)||/^icons\//.test(f)||f==='images/nebula-background.webp'||f==='images/brand/news-alien.webp'||/^images\/brand\/loading-(alien|dot-\d+)\.webp$/.test(f)||/^images\/cursor-(star|point)\.svg$/.test(f)||f==='apple-touch-icon.png'||f==='favicon-32.png')&&f!=='sw.js').sort();
 const hash=createHash('sha256');files.forEach(f=>hash.update(f).update(readFileSync(resolve(dist,f))));
 const version=hash.digest('hex').slice(0,12);
 const code=`// 星序：僅快取公開靜態檔案。雲端留言與登入必須連線。\nconst CACHE='xingxu-static-${version}';\nconst FILES=${JSON.stringify(files)};\nconst base=self.registration.scope;\nself.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new URL(f,base).href))).then(()=>self.skipWaiting())));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('xingxu-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',e=>{\n const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(base)||u.pathname.includes('/firebase/')||u.pathname.endsWith('/api/sky-events')||u.pathname.endsWith('/.netlify/functions/sky-events'))return;\n if(r.mode==='navigate'){e.respondWith(fetch(r).catch(async()=>{const c=await caches.open(CACHE);const key=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;return await c.match(new URL(key,u.origin).href)||await c.match(new URL('index.html',base).href)||Response.error();}));return;}\n e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&res.type==='basic')await c.put(r,res.clone()).catch(()=>{});return res;}));\n});\n`;
 writeFileSync(resolve(dist,'sw.js'),code);
}};}
