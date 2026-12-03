// 2.6：原星圖不重繪，僅為既有 SVG 與原版插畫加入一次性的進場動畫。
window.XINGXU_ANIMATE_CONSTELLATION = (host, id) => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduce.matches || !('IntersectionObserver' in window))return;
  // 亮星先出現，線條再繪製；不改變任何星點座標、半徑與可點擊區。
  function animateChart(svg) {
    if(!svg)return;
    const dots=[...svg.querySelectorAll('circle')].filter(c=>c.getAttribute('fill')!=='transparent'&&c.getAttribute('opacity')!=='.42');
    const edges=[...svg.querySelectorAll('line')];
    dots.forEach((dot,i)=>{dot.style.setProperty('--star-delay',`${Math.min(i*65,520)}ms`);dot.classList.add('xx26-dot');});
    edges.forEach((edge,i)=>{edge.setAttribute('pathLength','1');edge.style.setProperty('--line-delay',`${400+Math.min(i*75,750)}ms`);edge.classList.add('xx26-edge');});
    svg.classList.add('xx26-chart-play');
  }
  // 只在可見時播放；不會讓使用者必須等動畫結束才能點亮星。
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(!entry.isIntersecting)return; const el=entry.target;observer.unobserve(el);
      if(el.tagName.toLowerCase()==='svg')animateChart(el);
      else {el.classList.add('xx26-art-play');}
    });
  },{threshold:.16});
  host.querySelectorAll('.hero-chart svg,.bright-section .v2-canvas svg').forEach(svg=>observer.observe(svg));
  const img=host.querySelector('.intro-section .extra-art');
  if(img){
    // 疊加原共用星圖輪廓作為短暫過場，圖像本身保持原始檔案與大小。
    // 星圖與插畫未必逐像素對齊，所以不將星圖疊在插畫上冒充定位；只做柔光顯影。
    observer.observe(img);
  }
};
