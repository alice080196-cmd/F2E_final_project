import React,{useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,useLocation,Navigate} from 'react-router-dom';
import {Provider} from 'react-redux';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query';
import {store} from './state/store';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Catalog from './pages/Catalog';
import About from './pages/About';
import Guide from './pages/Guide';
import Corner from './components/Corner';
import styles from './App.module.css';
const queryClient=new QueryClient();
const titles={'/':'首頁','/seasons':'四季星空','/myths':'神話故事','/catalog':'16 星座圖鑑','/about':'關於星序','/guide':'觀星指南'};
function App(){
 const location=useLocation();
 useEffect(()=>{document.title=`${titles[location.pathname]||'星序'}｜星序`;document.documentElement.classList.remove('xx26-leaving');window.scrollTo({top:0,behavior:'instant'});},[location.pathname]);
 // 6 個真實 React Router 頁面；高風險 Canvas 與留言板保留原版獨立 HTML 路徑。
 return <>{location.pathname!=='/'&&<Corner/>}<div key={location.pathname} className={location.pathname==='/'?undefined:styles.route}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/seasons" element={<Timeline/>}/><Route path="/myths" element={<Timeline myth/>}/><Route path="/catalog" element={<Catalog/>}/><Route path="/about" element={<About/>}/><Route path="/guide" element={<Guide/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></div></>;
}
createRoot(document.getElementById('root')).render(<Provider store={store}><QueryClientProvider client={queryClient}><HashRouter><App/></HashRouter></QueryClientProvider></Provider>);

// 正式打包後才啟用離線快取；開發版不使用 Service Worker。
if(import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('sw.js',document.baseURI)).catch(error=>console.warn('離線功能尚未啟用',error)));
}
