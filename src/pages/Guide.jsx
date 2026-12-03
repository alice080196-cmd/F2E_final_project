import {useState,useEffect} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {seasons,detailLink} from './Timeline';
import styles from './Guide.module.css';
const labels=['觀星前準備','尋找星座季節','查詢星座觀測資訊','觀星注意事項','常見問題'];
const faq='不一定。認識星座先從肉眼和星圖開始；觀察 M44 等寬廣星團及 M31 與大犬座雙星團、英仙座雙星團時，雙筒望遠鏡很實用。';
// 原本指南五個選項由 useState 控制；季節選單只在第二、第三項出現。
export default function Guide(){
 const [params]=useSearchParams();const initial=params.get('season');
 const [season,setSeason]=useState(seasons.some(s=>s[0]===initial)?initial:'spring');
 const [index,setIndex]=useState(0);
 const options=window.XINGXU_CATALOG.filter(s=>s.season===season);
 const [selected,setSelected]=useState(options[0].id);
 const choice=options.find(s=>s.id===selected)||options[0];const d=window.XINGXU_ALL[choice.id];
 useEffect(()=>{if(seasons.some(s=>s[0]===initial))setSeason(initial);},[initial]);
 // 這些 HTML 來自原本本機指南資料，不包含訪客或 Firebase 的輸入。
 const original=window.XINGXU_GUIDES[index===1||index===2?season:'spring'][index].html;
 const html=index===4?original.replace('不一定。認識星座先從肉眼和星圖開始；觀察 M44 等寬廣星團時，雙筒望遠鏡很實用。',faq):original;
 return <main id="content" className="page-wrap"><h1>觀星指南</h1><div className={`guide-layout ${styles.layout}`}><nav className="guide-menu" role="tablist" aria-label="觀星指南選單">{labels.map((n,i)=><button key={n} data-guide={i} role="tab" aria-selected={i===index} onClick={()=>setIndex(i)}>{n}</button>)}</nav><div className="guide-display"><div className="guide-season" hidden={index!==1&&index!==2} aria-label="選擇季節">{seasons.map(([k,n])=><button key={k} data-guide-season={k} className={season===k?'active':''} aria-pressed={season===k} onClick={()=>{setSeason(k);setSelected(window.XINGXU_CATALOG.find(s=>s.season===k).id);}}>{n}季</button>)}</div><div id="guideContent" role="tabpanel" key={`${index}-${season}`} className={styles.panel}>{index===2?<div className="panel"><label htmlFor="pick">選擇想看的星座：</label><select className="search" id="pick" value={choice.id} onChange={e=>setSelected(e.target.value)}>{options.map(s=><option key={s.id} value={s.id}>{s.cn} · {s.en}</option>)}</select><div id="guideResult"><h3>{d.cn} · {d.en}</h3><p>適合觀測月份（臺灣晚間）：{d.season}</p><p>代表亮星：{d.star}</p><p>{d.recognize}</p><a href={detailLink(choice)}>查看完整星座介紹 →</a><p className="tiny">這是固定的季節性資訊，不是即時觀測預報。</p></div></div>:<div dangerouslySetInnerHTML={{__html:html}}/>}</div></div></div><nav className="bottom-nav"><Link to="/catalog">星座介紹</Link><Link to="/myths">神話故事</Link><Link to="/seasons">四季星空</Link></nav></main>;
}
