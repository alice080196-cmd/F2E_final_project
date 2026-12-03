// 迷你星圖沿用原始天文座標投影，不重新設計星點。
export default function StarChart({id,name}){
 const chart=window.XINGXU_CONSTELLATION_CHART(id);
 if(!chart)return <svg viewBox="0 0 600 420" aria-label="暫無星圖"/>;
 const by=Object.fromEntries(chart.pts.map(p=>[p.en,p]));
 return <svg className="chart-lines" viewBox="0 0 600 420" role="img" aria-label={`${name}星座連線圖`}>
   {chart.edges.map(([a,b],i)=><line key={`${a}-${b}`} pathLength="1" x1={by[a].x} y1={by[a].y} x2={by[b].x} y2={by[b].y} stroke="currentColor" strokeWidth="1.5" opacity=".85" style={{animationDelay:`${Math.min(i*.045,.55)}s`}}/>)}
   {chart.pts.map(p=><circle key={p.en} cx={p.x} cy={p.y} r={p.mag<2?3.7:2.1} fill="currentColor"/>)}
 </svg>;
}
