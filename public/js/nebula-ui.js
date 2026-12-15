/* 新版星序：共用版面、動畫及導覽。原資料與觀測運算仍由原檔提供。 */
(() => {
  'use strict';
  // 每個頁面設定自己的種類與回到網站根目錄的相對路徑。
  const page = document.body.dataset.page;
  window.XINGXU_FIRST_INTRO=()=>{try{if(sessionStorage.getItem('xx27-intro-seen'))return false;sessionStorage.setItem('xx27-intro-seen','1');return true;}catch{return !window.__xx27IntroSeen && (window.__xx27IntroSeen=true);}};
  const root = document.body.dataset.root || '';
  const host = document.querySelector('#content');
  const catalog = window.XINGXU_CATALOG || [];
  const seasons = [['spring','春','Spring'],['summer','夏','Summer'],['autumn','秋','Autumn'],['winter','冬','Winter']];
  const q = new URLSearchParams(location.search);
  const currentSeason = location.pathname.match(/\/(spring|summer|autumn|winter)\//)?.[1] || q.get('season') || 'spring';
  // 跳脫文字，避免資料中的特殊符號被誤認為 HTML。
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // 常用入口改為 React Router；舊 HTML 仍保留，避免既有書籤失效。
  const link = (file) => {
    const match=/^(seasons|catalog|myths|guide|about)\.html(\?.*)?$/.exec(file);
    return match ? root+'index.html#/'+match[1]+(match[2]||'') : root+file;
  };
  const detailLink = (s,story=false) => link(`${s.season}/${story?'story':'constellation'}.html?id=${encodeURIComponent(s.id)}`);
  // 建立固定背景與透明動畫層，背景原圖不被拉長或重複拼接。
  const background = document.createElement('div');
  background.className='nebula-bg'; background.setAttribute('aria-hidden','true');
  document.body.prepend(background);
  const ambient = document.createElement('canvas');
  ambient.id='ambientSky'; ambient.setAttribute('aria-hidden','true');
  document.body.prepend(ambient);
  // 四角星形以貝茲曲線繪製，保留原稿細長星芒的造型。
  const sparkle = '<path d="M0 -50 C4 -13 11 -4 49 0 C11 4 4 13 0 50 C-4 13 -11 4 -49 0 C-11 -4 -4 -13 0 -50Z" fill="currentColor"/>';
  // 左上角小房子、斜線、兩個星點都是 SVG，而不是截圖按鈕。
  function homeCorner(){
    const a=document.createElement('a'); a.className='corner-home'; a.href=link('index.html'); a.setAttribute('aria-label','返回首頁');
    a.innerHTML=`<svg viewBox="0 0 122 122" aria-hidden="true"><path d="M10 111 L114 7" fill="none" stroke="currentColor" stroke-width=".85"/><g transform="translate(10 111) scale(.12) rotate(45)">${sparkle}</g><g transform="translate(114 7) scale(.12) rotate(45)">${sparkle}</g><path d="M16 28 L33 15 Q35 13 37 15 L52 28 L52 47 Q52 51 48 51 H41 V43 Q35 34 29 43 V51 H20 Q16 51 16 47Z" fill="currentColor"/></svg>`;
    document.body.append(a);
  }
  if (page!=='home' && page!=='observatory' && page!=='react-shell') homeCorner();
  // 長頁面下滑後才顯示回頂端的斜線星芒按鈕。
  if (page!=='home' && page!=='observatory' && page!=='react-shell') {
    const up=document.createElement('button'); up.className='to-top'; up.hidden=true;
    // 右下角以斜線、兩端星芒包住向上的箭頭，對應左上角首頁造型。
    up.innerHTML=`<svg viewBox="0 0 122 122" aria-hidden="true"><path d="M8 114 L114 8" fill="none" stroke="currentColor" stroke-width=".9"/><g transform="translate(8 114) scale(.12)">${sparkle}</g><g transform="translate(114 8) scale(.12)">${sparkle}</g><path d="M86 103 V67 M72 81 L86 67 L100 81" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`; up.setAttribute('aria-label','回到頁面頂端');
    up.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); document.body.append(up);
    window.addEventListener('scroll',()=>{up.hidden=scrollY<250},{passive:true});
  }
  // Canvas 背景動畫：星點閃爍與流星使用時間差而非固定每幀位移。
  const ctx=ambient.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,stars=[],meteors=[],last=0,next=0,raf=0;
  const random=(a,b)=>a+Math.random()*(b-a);
  const obs=page==='observatory';
  function resize(){
    const dpr=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight;
    ambient.width=Math.round(w*dpr); ambient.height=Math.round(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
    stars=Array.from({length:obs?0:Math.min(95,Math.max(22,Math.round(w*h/16000)))},()=>({x:random(0,w),y:random(0,h),r:random(.35,1.3),a:random(.12,.48),phase:random(0,Math.PI*2),speed:random(.6,1.5)}));
    meteors=[]; if(reduced.matches) draw(0,false);
  }
  function spawn(){
    // 流星分成三種尺寸，較亮的大流星較少出現，避免每一顆都長得一樣。
    const roll=Math.random();
    const type=roll<.30?0:roll<.82?1:2;
    const styles=[
      {speed:[280,470],length:[24,55],width:[.65,1.15],alpha:[.45,.66],life:[.75,1.15],color:'211,226,255'},
      {speed:[340,660],length:[55,115],width:[1.2,2],alpha:[.62,.88],life:[.85,1.45],color:'255,244,229'},
      {speed:[440,790],length:[115,175],width:[2,3.1],alpha:[.78,.98],life:[1.0,1.6],color:'255,221,173'}
    ];
    const style=styles[type];
    // 手機依畫面縮短尾巴，避免一顆流星佔據整個畫面。
    const scale=Math.min(1,w/720+.25);
    const angle=random(.38,.95),speed=random(...style.speed)*Math.max(.67,scale),dir=Math.random()<.85?-1:1;
    meteors.push({x:random(w*.12,w*.93),y:random(h*.05,h*.77),vx:dir*Math.cos(angle)*speed,vy:Math.sin(angle)*speed,age:0,life:random(...style.life),len:random(...style.length)*scale,a:random(...style.alpha),width:random(...style.width)*scale,color:style.color});
  }
  function draw(t,animate=true){
    const dt=last?Math.min(.05,(t-last)/1000):0; last=t;
    ctx.clearRect(0,0,w,h);
    for(const s of stars){
      const a=s.a*(.75+.25*Math.sin(t*.001*s.speed+s.phase));
      ctx.beginPath();ctx.fillStyle=`rgba(255,245,255,${a})`;ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
    }
    // 觀測站不新增裝飾星點或流星，避免與具天文座標的星點混淆。
    if(animate&&!obs&&t>=next){
      // 隨機間隔與少量雙流星；同時限制數量，既能看見動畫又不造成干擾。
      const cap=w<700?3:5;
      if(meteors.length<cap)spawn();
      if(meteors.length<cap&&Math.random()<.28)spawn();
      next=t+random(480,1500);
    }
    for(const m of meteors){
      m.age+=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;
      const a=m.a*Math.max(0,Math.min(1,m.age/.12,(m.life-m.age)/.3));
      const v=Math.hypot(m.vx,m.vy),tx=m.x-m.vx/v*m.len,ty=m.y-m.vy/v*m.len;
      // 尾端由透明逐漸變亮，頭部額外畫一點光，讓快流星更容易辨認。
      const g=ctx.createLinearGradient(tx,ty,m.x,m.y);
      g.addColorStop(0,`rgba(${m.color},0)`);
      g.addColorStop(.65,`rgba(${m.color},${a*.48})`);
      g.addColorStop(1,`rgba(${m.color},${a})`);
      ctx.strokeStyle=g;ctx.lineWidth=m.width;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(m.x,m.y);ctx.stroke();
      ctx.fillStyle=`rgba(${m.color},${a})`;ctx.beginPath();ctx.arc(m.x,m.y,Math.max(.65,m.width*.66),0,Math.PI*2);ctx.fill();
    }
    meteors=meteors.filter(m=>m.age<m.life&&m.x>-130&&m.x<w+130&&m.y<h+130);
    if(animate)raf=requestAnimationFrame(draw);
  }
  function resume(){cancelAnimationFrame(raf);last=0;next=performance.now()+350;if(!document.hidden&&!reduced.matches&&!obs)raf=requestAnimationFrame(draw);else draw(0,false);}
  resize();resume();window.addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',resume);reduced.addEventListener?.('change',resume);
  // 迷你星圖取自期中共用星點，不另畫一套假的星座形狀。
  function miniChart(id){
    const chart=window.XINGXU_CONSTELLATION_CHART(id);
    if(!chart)return '<svg viewBox="0 0 600 420" aria-label="暫無星圖"></svg>';
    const by=Object.fromEntries(chart.pts.map(p=>[p.en,p]));
    const edges=chart.edges.map(([a,b],i)=>`<line pathLength="1" x1="${by[a].x}" y1="${by[a].y}" x2="${by[b].x}" y2="${by[b].y}" stroke="currentColor" stroke-width="1.5" opacity=".85" style="animation-delay:${Math.min(i*.045,.55)}s"/>`).join('');
    const dots=chart.pts.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="${p.mag<2?3.7:2.1}" fill="currentColor"/>`).join('');
    return `<svg class="chart-lines" viewBox="0 0 600 420" role="img" aria-label="${esc(catalog.find(s=>s.id===id)?.cn||id)}星座連線圖">${edges}${dots}</svg>`;
  }
  // 首頁 Logo 按朋友設計圖使用交錯「星」「序」、軌道圓和多層細線。
  function cover(){
    // 星芒四尖端對齊垂直與水平軸；保留細長曲線，不旋轉星芒本身。
    const coverStar='<path d="M0 -53 C3 -15 10 -5 49 0 C10 5 3 15 0 55 C-3 15 -10 5 -49 0 C-10 -5 -3 -15 0 -53Z" fill="currentColor"/>';
    // Logo 的文字仍採用原先指定的字型；調整位置與筆畫裝飾，不改網站名稱。
    const logo=`<svg viewBox="0 0 270 250" role="img" aria-label="星序">
      <g class="logo-letters" fill="currentColor">
        <text x="3" y="101" font-size="113" font-family="'Noto Serif TC','Source Han Serif TC','Noto Serif CJK TC','PMingLiU',serif" font-weight="600">星</text>
        <text x="115" y="215" font-size="126" font-family="'HY MyeongJo','HY Myeong','Noto Serif TC','Noto Serif CJK TC','PMingLiU',serif" font-weight="600">序</text>
      </g>
      <!-- 雙軌道略為偏心，裝飾線依序描繪；每條線以 pathLength 統一動畫長度。 -->
      <g class="logo-orbits" fill="none" stroke="currentColor" stroke-width=".85">
        <ellipse pathLength="1" cx="131" cy="133" rx="70" ry="70" transform="rotate(-28 131 133)"/>
        <ellipse pathLength="1" cx="131" cy="133" rx="72.5" ry="70" transform="rotate(26 131 133)"/>
        <path pathLength="1" d="M4 130 H109 M44 173 L96 162 L58 193 Z" stroke-linejoin="round"/>
        <path d="M49 170 L91 163 L60 182 Z" fill="currentColor" stroke="none"/>
        <path d="M48 201 L80 177 L60 211 Z" fill="currentColor" stroke="none"/>
        <path pathLength="1" d="M45 202 L59 215 L88 184 M50 204 L60 211" stroke-width=".65"/>
        <path pathLength="1" d="M149 240 L263 157 M155 240 L266 155 M156 237 L251 166" stroke-width=".75"/>
      </g>
      <!-- 主星芒及兩個小星芒分組，讓 CSS 可以獨立控制進場。 -->
      <g transform="translate(132 133) scale(.84)"><g class="logo-main-spark">${coverStar}</g></g>
      <g transform="translate(167 72) scale(.18)"><g class="logo-small-spark">${coverStar}</g></g>
      <g transform="translate(148 242) scale(.18)"><g class="logo-small-spark">${coverStar}</g></g>
    </svg>`;
    // WELCOME 的 O 使用正向星芒；兩條底線分開繪製，讓動畫依序延伸。
    const word=`<div class="welcome-word" aria-label="WELCOME"><span class="welcome-left">WELC</span><svg class="welcome-star" viewBox="-56 -59 112 118" aria-hidden="true"><g>${coverStar}</g></svg><span class="welcome-right">ME</span></div><svg class="welcome-lines" viewBox="0 0 520 26" preserveAspectRatio="none" aria-hidden="true"><g transform="translate(12 12) scale(.27)"><g class="welcome-origin">${coverStar}</g></g><path class="welcome-rule first" pathLength="1" d="M22 12 H490" fill="none" stroke="currentColor" stroke-width=".9"/><path class="welcome-rule second" pathLength="1" d="M58 17 H520" fill="none" stroke="currentColor" stroke-width=".9"/></svg>`;
    const nav=[['四季星空','seasons.html'],['觀星指南','guide.html'],['神話故事','myths.html'],['星空觀測站','observatory.html'],['關於星序','about.html'],['16 星座圖鑑','catalog.html'],['留言板','guestbook.html'],['宇宙生命劇場','stellar-life.html']];
    host.innerHTML=`<div class="cover-stage"><div class="cover-logo"><img class="xx28-brand" src="${root}images/brand/logo-light-blended.webp" alt="星序"></div><div class="cover-welcome">${word}</div>${nav.map(([label,url],i)=>`<a class="cover-link s${i+1}" href="${link(url)}"><span class="spark" aria-hidden="true">✦</span>${label}</a>`).join('')}</div>`;
    host.className='cover';
  }
  // 四季與神話總覽使用同一個時間軸元件，連結的目標不同。
  function timeline(myth=false){
    host.className='timeline-page';
    host.innerHTML=`<h1 class="vertical-title">${myth?'神話故事':'四季星空'}</h1><div class="timeline">${seasons.map(([key,cn,en],i)=>{
      const left=i%2===0;
      const links=catalog.filter(s=>s.season===key).map(s=>`<a href="${detailLink(s,myth)}">${esc(s.cn.replace(/座$/,''))}</a>`).join('<span aria-hidden="true">✦</span>');
      return `<div class="time-dot" style="grid-row:${i+1};--step:${i}"><svg viewBox="-52 -52 104 104" aria-hidden="true"><g transform="scale(.8,1)">${sparkle}</g><g transform="rotate(45) scale(.38)">${sparkle}</g></svg></div><section data-season="${key}" class="time-item ${left?'left':'right'}" style="grid-row:${i+1};--step:${i}"><h2>${left?`<small>${en}</small>　${cn}`:`${cn}　<small>${en}</small>`}</h2><div class="time-links">${links}</div></section>`;
    }).join('')}</div>`;
  }
  // 星座圖鑑：原本的搜尋與篩選邏輯移到獨立頁面，卡片改為精簡星圖。
  function atlas(){
    host.className='page-wrap';
    const initial=page==='season-index'?currentSeason:q.get('season');
    let season=seasons.some(x=>x[0]===initial)?initial:'all';
    host.innerHTML=`<h1>16 星座圖鑑</h1><div class="catalog-controls"><input id="atlasSearch" placeholder="搜尋星座、亮星、天體或關鍵字" aria-label="搜尋星座"><div class="season-filter">${[['all','全部'],...seasons.map(x=>[x[0],x[1]+'季'])].map(([k,n])=>`<button data-filter="${k}">${n}</button>`).join('')}</div></div><p id="atlasCount" aria-live="polite"></p><div class="atlas-grid" id="atlasGrid"></div>`;
    const field=document.getElementById('atlasSearch');
    // 等雲端星點載入完成後建立搜尋索引；只在圖鑑使用，不改星圖資料。
    const searchIndex=window.XINGXU_BUILD_ATLAS_SEARCH(catalog,window.XINGXU_ALL,window.XINGXU_STARS);
    function render(){
      // 搜尋可同時比對星座、亮星、天體名稱與主題；季節篩選仍然有效。
      const matches=searchIndex.find(field.value,season);
      document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===season);b.setAttribute('aria-pressed',String(b.dataset.filter===season));});
      document.getElementById('atlasCount').textContent=`顯示 ${matches.length} 個星座`;
      document.getElementById('atlasGrid').innerHTML=matches.map(s=>`<a class="atlas-entry" href="${detailLink(s)}">${miniChart(s.id)}<h3>${esc(s.cn)}</h3><small>${esc(s.en)} · ${esc(s.seasonCN)}</small></a>`).join('');
    }
    field.addEventListener('input',render);document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{season=b.dataset.filter;render();});render();
  }
  // 補充資料使用原本的參考連結，不將它刪除。
  function sources(d){return `<ul class="source-list">${d.sources.map(([name,url])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a></li>`).join('')}</ul>`;}
  function fold(title,body){return `<details class="disclosure"><summary>${esc(title)}</summary><div class="disclosure-body">${body}</div></details>`;}
  function hero(s,d,story){
    const links=story?[[detailLink(s),'星座介紹'],[link('myths.html'),'神話故事'],[link('seasons.html'),'四季星空']]:[[detailLink(s,true),'神話故事'],[link('guide.html?season='+s.season),'觀星指南'],[link('seasons.html'),'四季星空']];
    return `<section class="constellation-cover"><h1>${esc(d.cn)}　<span>${esc(d.en)}</span></h1><div class="constellation-hero-grid"><div class="side-title">${story?'神話故事':'星座介紹'}</div><div class="hero-chart">${miniChart(s.id)}</div><nav class="hero-nav">${links.map(([url,name])=>`<a href="${url}">${name}</a>`).join('')}</nav></div></section>`;
  }
  function starDetail(story=false){
    const candidates=catalog.filter(s=>s.season===currentSeason);
    const s=candidates.find(x=>x.id===q.get('id'))||candidates[0];
    const d=window.STARS[s.id], ui=window.XINGXU_UI;
    document.title=`${d.cn}${story?'神話故事':'星座介紹'}｜星序`;
    if(story){
      host.innerHTML=hero(s,d,true)+`<section class="detail-section" id="story"><h2 class="section-heading">神話故事</h2><div class="story-tabs" role="tablist" aria-label="故事章節">${d.chapters.map((c,i)=>`<button role="tab" aria-selected="${i===0}" data-chapter="${i}">第${['一','二','三','四','五'][i]||i+1}章</button>`).join('')}</div><div class="story-progress" aria-hidden="true"><span></span></div><div id="storyContent" class="story-content" role="tabpanel" aria-live="polite"></div><div class="story-bottom">${fold('不同版本與神話小知識',`<p>${esc(d.extra)}</p>`)}${fold('參考資料',sources(d))}</div>${window.XINGXU_EXTRA?.network?fold('秋季神話人物關係圖',window.XINGXU_EXTRA.network()):''}${fold('故事簡介與製作說明',`<h3>${esc(d.mythtitle)}</h3><p>${esc(d.mythlead)}</p><p>這是神話傳說的重新敘述，並非經科學證實的歷史事件。不同文獻對人物與細節可能有不同版本。</p>`)}</section>`;
      const buttons=[...document.querySelectorAll('[data-chapter]')];
      function show(i){const [title,text]=d.chapters[i];const content=document.getElementById('storyContent');// 章節改為分段排版；不使用打字機，避免妨礙長篇閱讀。
        content.getAnimations({subtree:true}).forEach(a=>a.cancel());
        content.innerHTML=`<h3>${esc(title)}</h3>${text.split(/\n\s*\n/).map(p=>`<p>${esc(p)}</p>`).join('')}`;
        buttons.forEach((b,j)=>b.setAttribute('aria-selected',String(j===i)));
        host.querySelector('.story-progress span').style.width=`${(i+1)/buttons.length*100}%`;
        if(!reduced.matches) [...content.children].forEach((node,j)=>node.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,delay:j*90,easing:'ease-out',fill:'backwards'}));}
      buttons.forEach((b,i)=>b.onclick=()=>show(i));show(0);
      return;
    }
    // 亮星互動仍直接使用期中 v2.js 原本的 chart() 和 bindChart()。
    const deep=d.deep.map(([name,desc],i)=>fold(name,`<div class="deep-row">${ui.deepAsset(s.id,i,name)}</div><p>${esc(ui.deepExplanation(name,desc))}</p><p class="v2-disclaimer">Image source: Stellarium</p>`)).join('');
    const facts=[['適合觀測月份（臺灣晚間）',d.season],['代表亮星',d.star],['星座面積',d.area],['占星／補充資訊',d.sign]].map(([k,v])=>`<div><span>${k}</span>${esc(v)}</div>`).join('');
    // 星座介紹與形象插畫移到代表亮星前面，預設展開，不修改原本的文字或圖片。
    host.innerHTML=hero(s,d,false)+`<section class="detail-section intro-section" id="intro">${fold('星座介紹與形象插畫',`<p>${esc(d.lead)}</p><img class="extra-art" src="${link('images/constellations/'+s.id+'.png')}" alt="${esc(d.cn)}原版形象插畫"><div class="fact-list">${facts}</div>`).replace('<details class="disclosure">','<details class="disclosure" open>')}</section><section class="detail-section bright-section" id="bright"><h2 class="section-heading">代表亮星</h2>${ui.chart(s.id)}${fold('所有亮星資料',d.stars.map(([n,t],i)=>`<button class="star-reference" data-star="${i}">✦ ${esc(n)}</button><p>${esc(t)}</p>`).join(''))}</section>${window.XINGXU_EXTRA?.mount(s.id)||''}<section class="detail-section" id="deep"><h2 class="section-heading">相關天體</h2>${deep}</section><section class="detail-section" id="additional"><h2 class="section-heading">星座補充資料</h2>${fold('辨認星座與歷史文化',`<p>${esc(d.recognize)}</p><p>${esc(d.history)}</p><p>星座連線圖是辨識輔助，實際尋星時請搭配可信星圖或觀星 App。觀測月份是一般性建議，不代表特定今晚的可見性或天氣。</p>`)}${fold('星座背後的神話',`<h3>${esc(d.mythtitle)}</h3><p>${esc(d.mythlead)}</p><a href="${detailLink(s,true)}">閱讀完整故事 →</a>`)}${fold('參考資料與製作說明',`<p>本文依參考資料整理並重新撰寫。神話為文化傳說，不是科學史實。</p>${sources(d)}`)}<nav class="bottom-nav"><a href="${link('catalog.html?season='+s.season)}">同季星座圖鑑</a><a href="${link('guide.html?season='+s.season)}">觀星指南</a><a href="${detailLink(s,true)}">神話故事</a></nav></section>`;
    const fav=document.createElement('button');fav.type='button';fav.className='xx31-favorite';fav.textContent='☆ 收藏此星座';fav.dataset.memberFavorite=JSON.stringify({kind:'constellation',id:s.id});host.querySelector('.intro-section')?.prepend(fav);window.dispatchEvent(new Event('xingxu-favorite-refresh'));
    ui.bindChart(host);
    // 2.8：在已選亮星的回饋區補上劇場入口，不變更星點位置或原有內容。
    const attachLife=i=>{const name=d.stars[i]?.[0];const f=host.querySelector('.v2-feedback');if(!name||!f)return;const candidates=(window.XINGXU_STARS||[]).filter(x=>x.group===s.id);const target=candidates.find(x=>name.includes(x.en))||candidates.find(x=>x.cn&&name.includes(x.cn))||(name.includes('Navi')?candidates.find(x=>x.en==='Gamma Cassiopeiae'):name.includes('Tarf')?candidates.find(x=>x.en==='Altarf'):null);if(!target)return;f.querySelector('.xx28-life-link')?.remove();const a=document.createElement('a');a.className='xx28-life-link';a.href=root+'stellar-life.html?star='+encodeURIComponent(target.en);a.textContent='✦ 探索這顆恆星的一生';f.append(a);};
    host.querySelectorAll('.v2-star').forEach(node=>{node.addEventListener('click',()=>attachLife(+node.dataset.i));node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')attachLife(+node.dataset.i);});});
    window.XINGXU_ANIMATE_CONSTELLATION?.(host,s.id);
    // 秋季與冬季的期中互動探索已獨立顯示於代表亮星與相關天體之間，綁定原本事件。
    window.XINGXU_EXTRA?.bind();
    // 原本的亮星清單仍可以觸發星圖中對應亮星的點擊事件。
    document.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{const node=host.querySelector(`.v2-star[data-i="${b.dataset.star}"]`);if(node){node.dispatchEvent(new Event('click'));host.querySelector('.v2-chart').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});}});
  }
  // 共用觀星指南保留四季五個類別的原文。使用者選季節後更新右欄。
  function guide(){
    host.className='page-wrap';let season=seasons.some(s=>s[0]===currentSeason)?currentSeason:'spring',index=0;
    const labels=['觀星前準備','尋找星座季節','查詢星座觀測資訊','觀星注意事項','常見問題'];
    host.innerHTML=`<h1>觀星指南</h1><div class="guide-layout"><nav class="guide-menu" role="tablist" aria-label="觀星指南選單">${labels.map((n,i)=>`<button data-guide="${i}" role="tab" aria-selected="${i===0}">${n}</button>`).join('')}</nav><div class="guide-display"><div class="guide-season" aria-label="選擇季節">${seasons.map(([k,n])=>`<button data-guide-season="${k}">${n}季</button>`).join('')}</div><div id="guideContent" role="tabpanel"></div></div></div><nav class="bottom-nav"><a href="${link('catalog.html')}">星座介紹</a><a href="${link('myths.html')}">神話故事</a><a href="${link('seasons.html')}">四季星空</a></nav>`;
    function render(){
      const panel=document.getElementById('guideContent');
      // 只有尋星季節、觀測資訊需要季節切換；其餘保留原本內容。
      document.querySelector('.guide-season').hidden = index!==1 && index!==2;
      document.querySelectorAll('[data-guide]').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.guide===index)));
      document.querySelectorAll('[data-guide-season]').forEach(b=>{b.classList.toggle('active',b.dataset.guideSeason===season);b.setAttribute('aria-pressed',String(b.dataset.guideSeason===season));});
      panel.innerHTML=window.XINGXU_GUIDES[index===1||index===2?season:'spring'][index].html;
      // 常見問題：只替換望遠鏡的回答為指定合併文案，其他問答保持原樣。
      if(index===4){
        const answer=panel.querySelectorAll('details')[1]?.querySelector('p');
        if(answer)answer.textContent='不一定。認識星座先從肉眼和星圖開始；觀察 M44 等寬廣星團及 M31 與大犬座雙星團、英仙座雙星團時，雙筒望遠鏡很實用。';
      }
      if(index===2){const pick=panel.querySelector('#pick');const out=panel.querySelector('#guideResult');function update(){const d=window.XINGXU_ALL[pick.value];const s=catalog.find(s=>s.id===pick.value);out.innerHTML=`<h3>${esc(d.cn)} · ${esc(d.en)}</h3><p>適合觀測月份（臺灣晚間）：${esc(d.season)}</p><p>代表亮星：${esc(d.star)}</p><p>${esc(d.recognize)}</p><a href="${detailLink(s)}">查看完整星座介紹 →</a><p class="tiny">這是固定的季節性資訊，不是即時觀測預報。</p>`;}pick.onchange=update;update();}
      if(!reduced.matches)panel.animate([{opacity:0},{opacity:1}],{duration:250});
    }
    document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>{index=+b.dataset.guide;render();});document.querySelectorAll('[data-guide-season]').forEach(b=>b.onclick=()=>{season=b.dataset.guideSeason;render();});render();
  }
  // 關於頁面依照設計稿排版，製作人與日期使用朋友提供的內容。
  function about(){host.className='page-wrap';host.innerHTML=`<h1>關於星序</h1><div class="about-copy">《星序》 STELLAR SEASONS<br>　星序名稱取自星星的四季時序<br>　是一個以四季星空為主題的探索網站<br>　讓讀者從夜空中的亮星出發，認識星空與文化</div><hr class="about-rule"><p class="about-copy">網站最近更新日期：　2026/12/08</p><div class="credits"><div>設計<strong>王禹婕</strong></div><div>程式<strong>林沂嫻</strong></div><div>指導老師<strong>俞齊山、陳珮玄</strong></div></div><div style="margin-top:32px">${fold('網站介紹與觀測說明','<p>《星序｜Seasons of the Sky》是一個結合天文科普、星座神話與互動導覽的學習型網站。希望讓初次接觸觀星的人，也能從熟悉的故事開始，一步步認識真實夜空。</p><p>我們將天文學與占星文化清楚區分；互動星圖為教學示意，並非即時、精確的天文定位系統。</p>')}</div>`;}
  // 等待可選的 Firebase 資料載入完成，再產生星圖；本機模式立即完成。
  if(page==='observatory'||page==='react-shell'||page==='stellar-life'||page==='journey')return;
  if(page==='home'){cover();if(!window.XINGXU_FIRST_INTRO())host.classList.add('skip-intro');return;}
  window.XINGXU_DATA_READY.then(()=>{
    if(page==='seasons'||page==='myths')timeline(page==='myths');
    else if(page==='catalog'||page==='season-index')atlas();
    else if(page==='new-detail'||page==='new-story')starDetail(page==='new-story');
    else if(page==='guide')guide();
    else if(page==='about')about();
  }).catch(error=>{console.error(error);host.textContent='頁面載入失敗，請重新整理。';});
})();

/* 2.7：共用麵包屑與操作星光。純裝飾不攔截任何事件。 */
(() => {
  const page=document.body.dataset.page, root=document.body.dataset.root||'';
  // 精確星圖維持原游標與拖曳操作；手機與減少動態偏好不播放拖尾。
  if(page==='observatory')return;
  const fine=matchMedia('(hover:hover) and (pointer:fine)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let canvas,ctx,w,h,raf=0,particles=[],trail=[],last=null,lastSpark=0;
  const colors=['#fff2ce','#e9d7ff','#bedfff','#ffd6e7'];
  function resize(){if(!canvas)return;const dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  function ensure(){if(canvas)return true;canvas=document.createElement('canvas');ctx=canvas.getContext('2d');if(!ctx){canvas=null;return false;}canvas.className='xx27-particles';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);resize();return true;}
  function tick(){if(!raf)raf=requestAnimationFrame(draw);}
  function star(x,y,r,angle,color,alpha){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.shadowColor=color;ctx.shadowBlur=r*1.6;ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.39:r;const px=Math.cos(a)*d,py=Math.sin(a)*d;if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}ctx.closePath();ctx.fill();ctx.restore();}
  function draw(t){raf=0;ctx.clearRect(0,0,w,h);trail=trail.filter(p=>t-p.t<280);particles=particles.filter(p=>t-p.t<p.life);ctx.lineCap='round';
    for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];if(b.t-a.t>70||Math.hypot(b.x-a.x,b.y-a.y)>130)continue;const f=Math.max(0,1-(t-b.t)/280);ctx.strokeStyle=`rgba(205,217,255,${f*f*.32})`;ctx.lineWidth=.35+f*1.7;ctx.shadowColor='#d6c8ff';ctx.shadowBlur=7*f;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}ctx.shadowBlur=0;
    for(const p of particles){const age=t-p.t,f=Math.max(0,Math.min(1,age/p.life)),seconds=age/1000;const drift=p.burst?1-Math.pow(1-f,2):f;star(p.x+p.dx*drift,p.y+p.dy*drift+seconds*seconds*(p.burst?65:36),p.size*(1-f*.58),p.angle+p.spin*f,p.color,(1-f)*(p.burst?1:.85));}
    if(trail.length||particles.length)tick();}
  function reset(){trail=[];particles=[];last=null;lastSpark=0;cancelAnimationFrame(raf);raf=0;if(ctx)ctx.clearRect(0,0,w,h);}
  function enabled(){return fine.matches&&!reduce.matches&&!document.hidden;}
  function sync(){document.documentElement.classList.toggle('xx27-cursor',enabled());if(!enabled())reset();}
  sync();fine.addEventListener('change',sync);reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);addEventListener('resize',resize,{passive:true});addEventListener('blur',reset);document.addEventListener('pointerleave',reset);
  const isField=e=>e.target.closest?.('input,textarea,select,[contenteditable]');
  document.addEventListener('pointermove',e=>{if(!enabled()||e.pointerType!=='mouse'||isField(e)){last=null;return;}if(!ensure())return;const t=performance.now(),x=e.clientX,y=e.clientY;const distance=last?Math.hypot(x-last.x,y-last.y):0;if(last&&distance<1)return;trail.push({x,y,t});if(t-lastSpark>20&&distance>3){lastSpark=t;for(let i=0;i<(e.buttons?3:2);i++){particles.push({x:x+(Math.random()-.5)*7,y:y+(Math.random()-.5)*7,dx:(last.x-x)*.4+(Math.random()-.5)*14,dy:(last.y-y)*.4+8+Math.random()*15,size:1.6+Math.random()*2.6,color:colors[Math.floor(Math.random()*colors.length)],t,life:480+Math.random()*260,angle:Math.random()*6,spin:(Math.random()-.5)*2,burst:false});}}last={x,y};trail=trail.slice(-100);particles=particles.slice(-180);tick();},{passive:true});
  document.addEventListener('click',e=>{if(!enabled()||!e.detail||e.button!==0||isField(e)||!ensure())return;const t=performance.now();for(let i=0;i<13;i++){const a=i*Math.PI*2/13+Math.random()*.2,d=26+Math.random()*39;particles.push({x:e.clientX,y:e.clientY,dx:Math.cos(a)*d,dy:Math.sin(a)*d,size:2+Math.random()*3.2,t,life:540+Math.random()*180,color:colors[i%colors.length],angle:a,spin:(Math.random()-.5)*4,burst:true});}particles=particles.slice(-180);tick();},{passive:true,capture:true});
})();
