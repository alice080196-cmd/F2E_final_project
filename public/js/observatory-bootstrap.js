// 觀測站仍由原本的 observatory.js 處理座標與拖曳，等資料準備好才載入。
window.XINGXU_DATA_READY.then(() => {
  const script = document.createElement('script');
  script.src = 'js/observatory.js';
  document.body.appendChild(script);
});
// 以下只管理浮動介面，完全不改 Canvas、星點資料及投影公式。
const quickPanel = document.getElementById('quickPanel');
const quickToggle = document.getElementById('quickToggle');
const starPanel = document.getElementById('starPanel');
const helpPanel = document.getElementById('helpPanel');
const helpToggle = document.getElementById('obsHelp');
const toolbar = document.querySelector('.float-tools');
const collapse = document.getElementById('toolsCollapse');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const quickTip = document.getElementById('quickTip');
let typingTimer = 0;
// 快速尋星每次打開時逐字顯示提示，按鈕立即可使用，不必等動畫播完。
function stopTyping(){
  clearTimeout(typingTimer);
  quickTip.classList.remove('typing');
}
function typeQuickTip(){
  stopTyping();
  const text='快速尋星｜點擊按鈕即顯示該星位置';
  const chars=Array.from(text);
  const target=quickTip.querySelector('span');
  if(motion.matches){target.textContent=text;return;}
  let i=0;
  target.textContent='';
  quickTip.classList.add('typing');
  function tick(){
    target.textContent=chars.slice(0,++i).join('');
    if(i<chars.length)typingTimer=setTimeout(tick,55);
    else stopTyping();
  }
  tick();
}
function hidePanel(panel){
  panel.hidden=true;
  if(panel===quickPanel){quickToggle.setAttribute('aria-expanded','false');stopTyping();}
  if(panel===helpPanel)helpToggle.setAttribute('aria-expanded','false');
}
function openPanel(panel){
  panel.hidden=false;
  if(panel===quickPanel){quickToggle.setAttribute('aria-expanded','true');typeQuickTip();}
  if(panel===helpPanel)helpToggle.setAttribute('aria-expanded','true');
  requestAnimationFrame(()=>keepPanelVisible(panel));
}
quickToggle.setAttribute('aria-expanded','false');
quickToggle.setAttribute('aria-controls','quickPanel');
helpToggle.setAttribute('aria-controls','helpPanel');
quickToggle.addEventListener('click',()=>{
  if(!quickPanel.hidden){hidePanel(quickPanel);return;}
  hidePanel(starPanel);hidePanel(helpPanel);openPanel(quickPanel);
});
// ⋮ 保留舊觀測說明，並提供再次觀看教學的入口。
helpToggle.addEventListener('click',()=>{
  if(!helpPanel.hidden){hidePanel(helpPanel);return;}
  hidePanel(quickPanel);openPanel(helpPanel);
});
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>hidePanel(document.getElementById(button.dataset.close))));
// > 收合後仍留在右側，按 < 可以恢復原工具列。星圖尺寸不受影響。
function setCollapsed(value){
  toolbar.classList.toggle('is-collapsed',value);
  collapse.setAttribute('aria-expanded',String(!value));
  collapse.setAttribute('aria-label',value?'展開工具列':'收合工具列');
  collapse.title=value?'展開工具列':'收合工具列';
  if(value){hidePanel(quickPanel);hidePanel(helpPanel);}
}
collapse.addEventListener('click',()=>setCollapsed(!toolbar.classList.contains('is-collapsed')));
// 原本 info() 更新資訊區時，照舊打開亮星面板；拖曳後的位置不會被重設。
new MutationObserver(()=>{
  if(document.getElementById('starInfo').children.length){
    openPanel(starPanel);hidePanel(quickPanel);hidePanel(helpPanel);
  }
}).observe(document.getElementById('starInfo'),{childList:true,subtree:true});
// 只允許拖動面板頂端的小橫條，避免把星圖拖曳、按鈕點擊或內容捲動混在一起。
const panels=[starPanel,quickPanel];
function placePanel(panel,x,y){
  const pad=4;
  const maxX=Math.max(pad,innerWidth-panel.offsetWidth-pad);
  const maxY=Math.max(pad,innerHeight-panel.offsetHeight-pad);
  panel.classList.add('is-positioned');
  panel.style.left=Math.max(pad,Math.min(maxX,x))+'px';
  panel.style.top=Math.max(pad,Math.min(maxY,y))+'px';
}
function keepPanelVisible(panel){
  if(panel.hidden||!panel.classList.contains('is-positioned'))return;
  const r=panel.getBoundingClientRect();
  placePanel(panel,r.left,r.top);
}
panels.forEach(panel=>{
  const handle=panel.querySelector('.panel-handle');
  let drag=null;
  handle.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return;
    const r=panel.getBoundingClientRect();
    drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};
    placePanel(panel,r.left,r.top);
    panel.classList.add('is-dragging');
    handle.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  handle.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    placePanel(panel,e.clientX-drag.x,e.clientY-drag.y);
  });
  function end(e){
    if(!drag||drag.id!==e.pointerId)return;
    drag=null;panel.classList.remove('is-dragging');
    if(handle.hasPointerCapture(e.pointerId))handle.releasePointerCapture(e.pointerId);
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(event=>handle.addEventListener(event,end));
  // 也可使用鍵盤方向鍵移動，手機、滑鼠與鍵盤都能操作。
  handle.addEventListener('keydown',e=>{
    const d={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];
    if(!d)return;e.preventDefault();
    const r=panel.getBoundingClientRect();placePanel(panel,r.left+d[0],r.top+d[1]);
  });
  if('ResizeObserver' in window)new ResizeObserver(()=>keepPanelVisible(panel)).observe(panel);
});
window.addEventListener('resize',()=>panels.forEach(keepPanelVisible));
// 新手教學：只記錄這個瀏覽器是否已回答邀請，不上傳個人資料。
const tour=document.getElementById('obsTour');
const tourKey='xingxu-observatory-tour-seen-v1';
const tourTitle=document.getElementById('tourTitle');
const tourText=document.getElementById('tourText');
const tourCount=document.getElementById('tourCount');
const focusRing=tour.querySelector('.tour-focus');
const invite=document.getElementById('tourInvite');
const stepButtons=document.getElementById('tourSteps');
const back=document.getElementById('tourBack');
const next=document.getElementById('tourNext');
// 每一個圖示各有一個步驟；直接聚焦現有工具，不另外模擬或改動星點。
const steps=[
  ['quickToggle','快速尋星','點擊放大鏡後，選擇亮星或四季代表星群，星圖就會移動到對應位置。'],
  ['lines','星座連線','開啟或關閉星座連線，方便辨認星座的形狀。'],
  ['labels','亮星名稱','開啟或關閉亮星名稱標示，讓星空更容易閱讀。'],
  ['zoomIn','放大星空','縮小視野範圍，讓星點之間的細節更容易看清楚。'],
  ['zoomOut','縮小星空','擴大視野範圍，一次探索更廣的天空。'],
  ['reset','重設視野','回到觀測站原本的中心位置與縮放比例。'],
  [null,'返回首頁','小房子圖示會帶你回到星序首頁。'],
  ['obsHelp','額外資訊','點擊 ⋮ 可以查看觀測說明、參考資料，也能重新觀看本教學。'],
  ['toolsCollapse','收合工具列','點擊右箭頭可將工具列收進右側，再點左箭頭即可展開。'],
  ['sky','探索星空','直接拖曳星圖可移動視野，滾輪或雙指可縮放。點擊具名亮星會顯示資訊，拖住視窗上方的小橫條即可移動視窗。']
];
let step=-1;
function rememberTour(){try{localStorage.setItem(tourKey,'1');}catch(e){/* 瀏覽器限制儲存時仍可正常操作。 */}}
function seenTour(){try{return localStorage.getItem(tourKey)==='1';}catch(e){return false;}}
function finishTour(){rememberTour();if(tour.open)tour.close();step=-1;focusRing.hidden=true;}
function updateFocus(){
  if(!tour.open||step<0)return;
  const id=steps[step][0];
  // 最後一步是整張星圖，無需用框線包住滿版 Canvas。
  if(id==='sky'){focusRing.hidden=true;return;}
  const target=id?document.getElementById(id):toolbar.querySelector('a');
  if(!target)return;
  target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  const r=target.getBoundingClientRect();
  focusRing.hidden=false;
  Object.assign(focusRing.style,{left:(r.left-3)+'px',top:(r.top-3)+'px',width:(r.width+6)+'px',height:(r.height+6)+'px'});
}
function showStep(i){
  step=i;tour.classList.add('is-step');invite.hidden=true;stepButtons.hidden=false;tourCount.hidden=false;
  tourCount.textContent=`觀測教學 ${i+1} / ${steps.length}`;
  tourTitle.textContent=steps[i][1];tourText.textContent=steps[i][2];
  back.disabled=i===0;next.textContent=i===steps.length-1?'開始探索':'下一步';
  updateFocus();
  if(!motion.matches)tour.querySelector('.tour-card').animate([{opacity:.4},{opacity:1}],{duration:240});
  next.focus({preventScroll:true});
}
function startTour(){
  setCollapsed(false);hidePanel(quickPanel);hidePanel(helpPanel);hidePanel(starPanel);
  if(!tour.open)tour.showModal();showStep(0);
}
function askTour(){
  step=-1;tour.classList.remove('is-step');focusRing.hidden=true;invite.hidden=false;stepButtons.hidden=true;tourCount.hidden=true;
  tourTitle.textContent='你是第一次在星序觀測星空嗎？';tourText.textContent='是否需要觀測教學？';
  if(!tour.open)tour.showModal();
}
document.getElementById('tourYes').addEventListener('click',startTour);
document.getElementById('tourNo').addEventListener('click',finishTour);
document.getElementById('tourSkip').addEventListener('click',finishTour);
document.getElementById('replayTour').addEventListener('click',startTour);
back.addEventListener('click',()=>{if(step>0)showStep(step-1);});
next.addEventListener('click',()=>{if(step===steps.length-1)finishTour();else showStep(step+1);});
tour.addEventListener('cancel',e=>{e.preventDefault();finishTour();});
window.addEventListener('resize',updateFocus);
// 第一次開啟觀測站時顯示；選擇否或完成後不再自動打擾。
if(!seenTour())askTour();
