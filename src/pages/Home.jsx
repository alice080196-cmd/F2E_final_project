import {useState} from 'react';
import {Link} from 'react-router-dom';
import art from './home-art.json';
import styles from './Home.module.css';
// 只把現有首頁包裝成真正 React 元件；原 SVG、文字、尺寸與位置沿用 2.5。
const nav=[['四季星空','/seasons',true],['觀星指南','/guide',true],['神話故事','/myths',true],['星空觀測站','observatory.html'],['關於星序','/about',true],['16 星座圖鑑','/catalog',true],['留言板','guestbook.html'],['宇宙生命劇場','stellar-life.html']];
export default function Home(){const [intro]=useState(()=>window.XINGXU_FIRST_INTRO());return <main id="content" className={`cover ${styles.page} ${intro?'':'skip-intro'}`}><div className={`cover-stage ${styles.stage}`}><div className="cover-logo"><img className="xx28-brand" src="images/brand/logo-light-blended.webp" alt="星序"/></div><div className="cover-welcome" dangerouslySetInnerHTML={{__html:art.word}}/>{nav.map(([label,url,internal],i)=>{const props={className:`cover-link s${i+1}`,children:<><span className="spark" aria-hidden="true">✦</span>{label}</>};return internal?<Link key={url} to={url} {...props}/>:<a key={url} href={url} {...props}/>;})}</div></main>;}
