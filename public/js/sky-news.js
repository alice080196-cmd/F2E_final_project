/* 3.3：只使用公開天象日期、標題與原文網址，不轉載文章、圖片或個人資料。 */
(()=>{
 const SOURCE='https://tam.gov.taipei/OpenData.aspx?SN=D386D761E24960D0';
 const LIST='https://tam.gov.taipei/News_Link_pic.aspx?n=B64052C7930D4913';
 const CACHE='xingxu-sky-news-v1',CHECKED='2026-12-05';
 const backup=[
 {date:'2026-12-13',title:'木星接近軒轅十四',url:'https://tam.gov.taipei/News_Content.aspx?n=B64052C7930D4913&s=01471E2BAE13E89E',note:'深夜至黎明前，可往東方至較高的天空尋找木星與獅子座。'},
 {date:'2026-12-14',title:'雙子座流星雨極大',url:'https://tam.gov.taipei/News_Content.aspx?n=B64052C7930D4913&s=6EFC2FD4FC2B928F',note:'預測 22:00 左右極大；適合在遠離光害的開闊處，以肉眼觀賞。'},
 {date:'2026-12-22',title:'冬至',url:'https://tam.gov.taipei/News_Content.aspx?n=B64052C7930D4913&s=55CF832930136EEC',note:'北半球白晝最短，適合認識四季日照變化。'},
 {date:'2026-12-24',title:'平安夜最大滿月',url:'https://www.travel.taipei/zh-tw/news/details/68454',note:'可在晴朗的夜晚觀賞滿月。'},
 {date:'2027-01-04',title:'象限儀座流星雨極大',url:'https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=5639F4FC204E5EC3',note:'極大期較短，臺灣可參考極大前的夜間觀測窗口。'},
 {date:'2027-02-21',title:'半影月食',url:'https://tam.gov.taipei/News_Content.aspx?n=49854D6439EC40C0&s=9DC4DB42707CD3AD',note:'臺灣可見，亮度改變不明顯，肉眼可能難以察覺。'},
 {date:'2027-05-06',title:'寶瓶座 η 流星雨極大',url:'https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=5639F4FC204E5EC3',note:'觀測前請確認輻射點升起時段、天氣與最新預報。'},
 {date:'2027-07-18',end:'2027-07-19',title:'半影月食',url:'https://tam.gov.taipei/News_Content.aspx?n=49854D6439EC40C0&s=9DC4DB42707CD3AD',note:'7/18 至 7/19，臺灣可見；月面亮度變化不明顯。'}];
 const day=(d=new Date())=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);return ['year','month','day'].map(x=>parts.find(p=>p.type===x).value).join('-');};
 const safeUrl=url=>{try{const u=new URL(url);return u.protocol==='https:'&&['tam.gov.taipei','www.gov.taipei','www.travel.taipei','travel.taipei'].includes(u.hostname)?u.href:null;}catch{return null;}};
 function normalize(raw){if(!Array.isArray(raw))throw Error('天象資料格式不符');return raw.flatMap(row=>{const title=String(row.title||'');const m=/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})\s*(.+)$/.exec(title);const url=safeUrl(row.Source);if(!m||!url)return [];const date=[m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-');if(!Number.isFinite(Date.parse(date)))return [];return [{date,title:m[4].replace(/\s*★+\s*$/,'').trim().slice(0,100),url}];});}
 const getCache=()=>{try{const c=JSON.parse(localStorage.getItem(CACHE)||'null');return c&&Array.isArray(c.items)&&typeof c.at==='string'&&Number.isFinite(Date.parse(c.at))&&c.items.every(x=>typeof x.date==='string'&&typeof x.title==='string'&&safeUrl(x.url))?c:null;}catch{return null;}};
 const setCache=c=>{try{localStorage.setItem(CACHE,JSON.stringify(c));}catch{}};
 const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text)x.textContent=text;if(cls)x.className=cls;return x;};
 function upcoming(items,today){return items.filter(x=>(x.end||x.date)>=today).sort((a,b)=>a.date.localeCompare(b.date));}
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let slides=[],channel=0,paused=reduced.matches,rotation=0;
 const host=document.getElementById('journey-news'),dots=document.getElementById('journey-news-dots'),prev=document.getElementById('journey-news-prev'),next=document.getElementById('journey-news-next'),pause=document.getElementById('journey-news-pause'),screen=document.querySelector('.journey-tv');
 function drawSlide(){host.replaceChildren();dots.replaceChildren();document.getElementById('journey-news-channel').textContent=slides.length?'CH '+String(channel+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0'):'';prev.disabled=next.disabled=pause.disabled=slides.length<2;if(!slides.length){host.append(el('p','目前沒有可確認的未來天象，請查看天文館最新預報。'));return;}const e=slides[channel],row=el('article','','journey-news-item'),date=el('div','','journey-news-date');date.append(el('small',e.date.slice(0,4)),el('strong',e.date.slice(5).replace('-','/')));const body=el('div','','journey-news-body'),a=el('a',e.title+' ↗');a.href=safeUrl(e.url)||LIST;a.target='_blank';a.rel='noopener noreferrer';const days=Math.round((Date.parse(e.date)-Date.parse(day()))/86400000);body.append(a,el('p',days<0?'進行中':days===0?'今天':'距離 '+days+' 天'));body.append(el('p',e.note||'觀測時段與可見地區請參考官方完整預報。'));row.append(date,body);host.append(row);slides.forEach((item,i)=>{const b=el('button',String(i+1));b.type='button';b.setAttribute('aria-label','第 '+(i+1)+' 則：'+item.title);b.setAttribute('aria-current',String(i===channel));b.onclick=()=>change(i,true);dots.append(b);});}
 function scheduleRotation(){clearInterval(rotation);if(!paused&&slides.length>1)rotation=setInterval(()=>{if(!document.hidden&&!document.getElementById('journey-dashboard').hidden&&!screen.matches(':hover')&&!screen.contains(document.activeElement))change(channel+1);},7000);}
 function change(i,manual=false){if(!slides.length)return;channel=(i+slides.length)%slides.length;const focused=dots.contains(document.activeElement);drawSlide();if(focused)dots.children[channel]?.focus({preventScroll:true});if(manual)scheduleRotation();}
 function updatePause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?'播放自動輪播':'暫停自動輪播');scheduleRotation();}
 prev.onclick=()=>change(channel-1,true);next.onclick=()=>change(channel+1,true);pause.onclick=()=>{paused=!paused;updatePause();};reduced.addEventListener('change',e=>{if(e.matches){paused=true;updatePause();}});updatePause();
 function render(items,caption){const status=document.getElementById('journey-news-status');if(!host||!status)return;status.textContent=caption;const old=slides[channel];slides=upcoming(items,day()).slice(0,5);channel=Math.max(0,slides.findIndex(e=>old&&e.date===old.date&&e.title===old.title));drawSlide();scheduleRotation();}
 function combine(items){const valid=upcoming(items,day()),seen=new Set(valid.map(e=>e.date));return [...valid.map(e=>{const match=backup.find(b=>b.date===e.date&&b.url===e.url);return match?{...e,note:match.note,end:match.end}:e;}),...backup.filter(b=>!seen.has(b.date))];}
 async function request(url){const res=await fetch(url,{signal:AbortSignal.timeout(6500),cache:'no-store',credentials:'omit'});if(!res.ok)throw Error('來源無法連線');const text=await res.text();return normalize(JSON.parse(text.replace(/^\uFEFF/,'')));}
 let pending=false,attemptDay='';
 async function refresh(force=false){if(pending)return;const today=day();if(!force&&attemptDay===today)return;attemptDay=today;pending=true;const button=document.getElementById('journey-news-refresh');button.disabled=true;const cache=getCache();if(!force&&cache&&day(new Date(cache.at))===today){render(combine(cache.items),'今日已讀取官方資料 · 另含已核對年鑑預報');button.disabled=false;pending=false;return;}
 render(combine(cache?.items||[]),cache?'正在更新；暫顯上次資料 '+day(new Date(cache.at)):'正在更新；暫顯 '+CHECKED+' 整理的預報');
 // 開發與 Netlify 提供同源代理；純靜態主機亦可嘗試官方 JSON（若來源允許 CORS）。
 const urls=[SOURCE,new URL('api/sky-events',location.href).href,new URL('/.netlify/functions/sky-events',location.origin).href];
 try{const items=await Promise.any(urls.map(request));setCache({items,at:new Date().toISOString()});render(combine(items),'官方資料已更新 '+today+' · 另含已核對年鑑預報');}catch{render(combine(cache?.items||[]),cache?'連線未成功 · 上次取得 '+day(new Date(cache.at))+'，另含備用預報':'連線未成功 · 使用 '+CHECKED+' 整理的備用預報');}finally{pending=false;button.disabled=false;}}
 document.getElementById('journey-news-refresh').onclick=()=>refresh(true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.getElementById('journey-dashboard')?.hidden===false)refresh();});
 setInterval(()=>{if(!document.hidden&&document.getElementById('journey-dashboard')?.hidden===false)refresh();},30*60*1000);
 window.XINGXU_SKY_NEWS={start:()=>refresh()};
})();
