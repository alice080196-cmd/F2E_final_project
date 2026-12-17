// 星序 PWA：僅快取正式建置的公開靜態資源，不快取 Firebase／會員／即時 API 資料。
import {existsSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {createHash} from 'node:crypto';

export function offlineBuild(){
 return {name:'xingxu-offline',apply:'build',closeBundle(){
  const dist=resolve('dist');
  if(!existsSync(dist))return;
  function list(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(resolve(dir,e.name)):[resolve(dir,e.name)]);}
  // 包含所有本機頁面、打包的 JS/CSS、圖片及圖示；不含後台設定資料與說明文件。
  const files=list(dist).map(f=>relative(dist,f).replaceAll('\\','/')).filter(f=>
   f!=='sw.js'&&!f.startsWith('firebase/')&&!f.startsWith('api/')&&!f.startsWith('.netlify/')&&
   (/^assets\//.test(f)||/\.(html|js|mjs|css|webmanifest|ico|png|webp|svg|jpe?g|gif|woff2?|ttf|otf)$/i.test(f))).sort();
  // 產生器本身也納入版本，修正快取策略時即使網站內容不變，仍會建立新快取。
  const hash=createHash('sha256').update(readFileSync(resolve('build/pwa.js')));
  files.forEach(f=>hash.update(f).update(readFileSync(resolve(dist,f))));
  const version=hash.digest('hex').slice(0,12);
  const code=`// 星序離線快取：僅限已建置的公開靜態檔案。
const CACHE='xingxu-static-${version}';
const FILES=${JSON.stringify(files)};
const base=self.registration.scope;
const staticURLs=new Set(FILES.map(f=>new URL(f.split('/').map(encodeURIComponent).join('/'),base).href));
function staticKey(url){
 const u=new URL(url);u.hash='';u.search='';
 if(u.pathname.endsWith('/'))u.pathname+='index.html';
 return staticURLs.has(u.href)?u.href:null;
}
// 統一以完整靜態網址作為快取鍵。Vite 的 module/crossorigin 請求可能帶不同 Origin，
// Vary: Origin 不應使同源、已知公開且內容固定的檔案離線時無法命中。
const matchStatic=(cache,key)=>cache.match(key,{ignoreVary:true});
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 // 分批下載，避免大量圖片同時佔用記憶體；所有資源完成才啟用新版。
 const urls=[...staticURLs];
 for(let i=0;i<urls.length;i+=8){
  await Promise.all(urls.slice(i,i+8).map(async key=>{
   const res=await fetch(key,{cache:'reload',credentials:'same-origin'});
   if(!res.ok||res.type!=='basic')throw new Error('無法預先快取：'+key);
   await c.put(key,res);
  }));
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('xingxu-static-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(base)||r.headers.has('range'))return;
 const key=staticKey(u.href);
 // 白名單外的請求交由瀏覽器處理，不存入快取（包含雲端、API 與私人資料）。
 if(!key)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  if(r.mode==='navigate'){
   try{return await fetch(r);}catch{return await matchStatic(c,key)||Response.error();}
  }
  const hit=await matchStatic(c,key);
  if(hit)return hit;
  try{
   const res=await fetch(r);
   if(res.ok&&res.type==='basic')await c.put(key,res.clone()).catch(()=>{});
   return res;
  }catch{return Response.error();}
 })());
});
`;
  writeFileSync(resolve(dist,'sw.js'),code);
 }};
}
