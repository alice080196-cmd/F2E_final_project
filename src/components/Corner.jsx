import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
const star='M0 -50 C4 -13 11 -4 49 0 C11 4 4 13 0 50 C-4 13 -11 4 -49 0 C-11 -4 -4 -13 0 -50Z';
// 原本左上及右下角造型，以 React 元件管理滾動時的顯示狀態。
export default function Corner(){
 const [show,setShow]=useState(window.scrollY>=250);
 useEffect(()=>{const update=()=>setShow(scrollY>=250);addEventListener('scroll',update,{passive:true});return()=>removeEventListener('scroll',update);},[]);
 return <><Link className="corner-home" to="/" aria-label="返回首頁"><svg viewBox="0 0 122 122" aria-hidden="true"><path d="M10 111 L114 7" fill="none" stroke="currentColor" strokeWidth=".85"/><g transform="translate(10 111) scale(.12) rotate(45)"><path d={star} fill="currentColor"/></g><g transform="translate(114 7) scale(.12) rotate(45)"><path d={star} fill="currentColor"/></g><path d="M16 28 L33 15 Q35 13 37 15 L52 28 L52 47 Q52 51 48 51 H41 V43 Q35 34 29 43 V51 H20 Q16 51 16 47Z" fill="currentColor"/></svg></Link>
 <button className="to-top" hidden={!show} aria-label="回到頁面頂端" onClick={()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}><svg viewBox="0 0 122 122" aria-hidden="true"><path d="M8 114 L114 8" fill="none" stroke="currentColor" strokeWidth=".9"/><g transform="translate(8 114) scale(.12)"><path d={star} fill="currentColor"/></g><g transform="translate(114 8) scale(.12)"><path d={star} fill="currentColor"/></g><path d="M86 103 V67 M72 81 L86 67 L100 81" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button></>;
}
