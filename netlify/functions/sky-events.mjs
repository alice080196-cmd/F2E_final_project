import {loadSkyEvents} from '../../build/sky-events.js';
export default async function handler(request){
 if(request.method!=='GET')return new Response(null,{status:405});
 try{return new Response(JSON.stringify(await loadSkyEvents()),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=900'}});}
 catch{return new Response(JSON.stringify({error:'官方天象資料暫時無法取得'}),{status:503,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});}
}
