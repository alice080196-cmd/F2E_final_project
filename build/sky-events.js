// 只代理固定的臺北天文館公開資料，避免開放式代理及使用者資料外傳。
const SOURCE='https://tam.gov.taipei/OpenData.aspx?SN=D386D761E24960D0';
let cache=null;
export async function loadSkyEvents(){
 if(cache&&Date.now()-cache.at<60*60*1000)return cache.data;
 const res=await fetch(SOURCE,{signal:AbortSignal.timeout(5500),headers:{accept:'application/json'}});
 if(!res.ok)throw Error('官方資料無法取得');
 const data=JSON.parse((await res.text()).replace(/^\uFEFF/,''));
 if(!Array.isArray(data))throw Error('官方資料格式不符');
 const items=data.filter(x=>typeof x.title==='string'&&typeof x.Source==='string').map(x=>({title:x.title,Source:x.Source}));
 cache={at:Date.now(),data:items};return items;
}
export function skyEventsPlugin(){const setup=server=>{server.middlewares.use('/api/sky-events',async(req,res)=>{if(req.method!=='GET'){res.statusCode=405;res.end();return;}res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');try{res.end(JSON.stringify(await loadSkyEvents()));}catch{res.statusCode=503;res.end(JSON.stringify({error:'官方天象資料暫時無法取得'}));}});};return {name:'xingxu-sky-events',configureServer:setup,configurePreviewServer:setup};}
