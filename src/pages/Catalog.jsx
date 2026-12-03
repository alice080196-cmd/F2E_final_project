import {useEffect,useMemo,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {useSearchParams} from 'react-router-dom';
import {useQuery} from '@tanstack/react-query';
import {motion,useReducedMotion} from 'framer-motion';
import {setSeason,setTerm} from '../state/store';
import {fetchAstronomy,localAstronomy} from '../services/astronomy';
import {seasons,detailLink} from './Timeline';
import StarChart from '../components/StarChart';
import styles from './Catalog.module.css';
export default function Catalog(){
 const dispatch=useDispatch(),{term,season}=useSelector(s=>s.atlas);
 const [params]=useSearchParams();const initial=params.get('season');
 // useState 管理目前輸入框的焦點狀態；Redux 保留跨頁搜尋值和季節篩選。
 const [focused,setFocused]=useState(false);
 useEffect(()=>{if(seasons.some(s=>s[0]===initial))dispatch(setSeason(initial));},[initial,dispatch]);
 // 真正由 React Query 讀取、快取後台星點；資料錯誤時用原資料備援，不阻擋圖鑑。
 const query=useQuery({queryKey:['astronomy',window.XINGXU_FIREBASE_URL],queryFn:fetchAstronomy,staleTime:60000,retry:false,refetchOnWindowFocus:false});
 const astronomy=query.data||localAstronomy;
 // 原共用投影函式以全域資料讀取座標。此入口在同步渲染前更新完整已驗證的資料。
 window.XINGXU_STARS=astronomy.stars;window.XINGXU_CONSTELLATION_LINES=astronomy.lines;window.XINGXU_DATA_SOURCE=astronomy.source;
 const index=useMemo(()=>window.XINGXU_BUILD_ATLAS_SEARCH(window.XINGXU_CATALOG,window.XINGXU_ALL,astronomy.stars),[astronomy]);
 const matches=index.find(term,season);const reduced=useReducedMotion();
 return <main id="content" className="page-wrap"><h1>16 星座圖鑑</h1><div className="catalog-controls"><input id="atlasSearch" className={focused?styles.focused:undefined} value={term} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} onChange={e=>dispatch(setTerm(e.target.value))} placeholder="搜尋星座、亮星、天體或關鍵字" aria-label="搜尋星座"/><div className="season-filter">{[['all','全部'],...seasons.map(x=>[x[0],x[1]+'季'])].map(([key,name])=><button key={key} data-filter={key} className={season===key?'active':''} aria-pressed={season===key} onClick={()=>dispatch(setSeason(key))}>{name}</button>)}</div></div><p id="atlasCount" aria-live="polite">顯示 {matches.length} 個星座</p><div className={`atlas-grid ${styles.results}`} id="atlasGrid" aria-busy={query.isFetching}>{matches.map(s=><motion.a layout={reduced?false:'position'} transition={{layout:{duration:.3}}} className="atlas-entry" key={s.id} href={detailLink(s)}><StarChart id={s.id} name={s.cn}/><h3>{s.cn}</h3><small>{s.en} · {s.seasonCN}</small></motion.a>)}</div></main>;
}
