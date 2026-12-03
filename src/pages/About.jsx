import content from './about-content.json';
import styles from './About.module.css';
// 原作者提供的文字、署名、日期和折疊區不改，轉成 React 頁面。
export default function About(){return <main id="content" className={`page-wrap ${styles.page}`} dangerouslySetInnerHTML={{__html:content}}/>;}
