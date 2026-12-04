// 跨頁星光：僅攔截同站、一般滑鼠點擊；新分頁、錨點與外站連結保持瀏覽器預設行為。
(() => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let leaving=false;
  function sessionStorageSafe(){try{return sessionStorage.getItem('xx27-intro-seen')==='1';}catch{return false;}}
  // 上一頁同站導覽時才播放進場，直接開首頁不額外遮住原 Logo 動畫。
  try { if(sessionStorage.getItem('xx26-route-transition')==='1') {sessionStorage.removeItem('xx26-route-transition');if(!reduce.matches && !(sessionStorage.getItem('xx27-intro-seen') && /(?:\/index\.html|\/)$/.test(location.pathname) && (!location.hash||location.hash==='#/'))){document.documentElement.classList.add('xx26-entering');setTimeout(()=>document.documentElement.classList.remove('xx26-entering'),420);}} } catch {}
  addEventListener('pageshow',()=>{document.documentElement.classList.remove('xx26-leaving');leaving=false;});
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||reduce.matches)return;
    const anchor=event.target.closest?.('a[href]');
    if(!anchor||anchor.download||(anchor.target&&anchor.target!=='_self'))return;
    const url=new URL(anchor.href,location.href);
    if(url.origin!==location.origin||!/^https?:$/.test(url.protocol)||url.pathname===location.pathname&&url.search===location.search||!url.pathname.endsWith('.html'))return;
    if(sessionStorageSafe() && /\/index\.html$/.test(url.pathname) && (!url.hash||url.hash==='#/'))return;
    // React Router 的 Link 已由 React 處理；只攔截沒有 preventDefault 的傳統頁面連結。
    event.preventDefault();if(leaving)return;leaving=true;
    document.documentElement.classList.add('xx26-leaving');
    try { if(!url.pathname.endsWith('/observatory.html'))sessionStorage.setItem('xx26-route-transition','1'); } catch {}
    setTimeout(()=>location.assign(url.href),230);
  });
})();
