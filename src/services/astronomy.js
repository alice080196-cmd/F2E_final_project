// React Query 讀取實際 Firebase Realtime Database；與原本的星圖驗證規則一致。
export const LOCAL_STARS=window.XINGXU_STARS;
export const LOCAL_LINES=window.XINGXU_CONSTELLATION_LINES;
export const localAstronomy={stars:LOCAL_STARS,lines:LOCAL_LINES,source:'local'};
export async function fetchAstronomy({signal}={}) {
  const url=window.XINGXU_FIREBASE_URL;
  if(!url)return localAstronomy;
  const controller=new AbortController();
  const abort=()=>controller.abort();
  signal?.addEventListener('abort',abort,{once:true});
  if(signal?.aborted)abort();
  const timer=setTimeout(abort,5000);
  try {
    const response=await fetch(url.replace(/\/$/,'')+'/astronomy.json',{signal:controller.signal,cache:'no-store'});
    if(!response.ok)throw Error('資料庫讀取失敗：HTTP '+response.status);
    const cloud=await response.json();
    const stars = cloud?.stars, lines = cloud?.lines;
    const originalStars = LOCAL_STARS, originalLines = LOCAL_LINES;
    if (!Array.isArray(stars) || !Array.isArray(lines) || stars.length !== originalStars.length || lines.length !== originalLines.length) throw Error('星點或連線數量不符');
    const old = new Map(originalStars.map(s => [s.en,s]));
    // 確認所有資料都是完整物件，再檢查識別鍵、星座、數值範圍和文字型態。
    if (stars.some(s => !s || typeof s !== 'object' || !old.has(s.en) || s.group !== old.get(s.en).group || (s.featured === true) !== (old.get(s.en).featured === true) || (s.featured !== undefined && typeof s.featured !== 'boolean') || !Number.isFinite(s.ra) || s.ra < 0 || s.ra >= 360 || !Number.isFinite(s.dec) || Math.abs(s.dec) > 90 || !Number.isFinite(s.mag) || typeof s.cn !== 'string' || typeof s.desc !== 'string')) throw Error('星點資料格式錯誤');
    if (new Set(stars.map(s => s.en)).size !== stars.length) throw Error('星點識別名稱重複');
    // 保留既有星點索引順序，不讓後台排列順序影響星圖方向和選取。
    const byName = new Map(stars.map(s => [s.en,s]));
    // 確認每條線連接兩個已存在的不同星點，且整體連線沒有被重複或遺漏。
    const edgeKey = pair => JSON.stringify([...pair].sort());
    if (lines.some(pair => !Array.isArray(pair) || pair.length !== 2 || pair[0] === pair[1] || !pair.every(n => old.has(n)))) throw Error('連線資料格式錯誤');
    const wanted = originalLines.map(edgeKey).sort();
    const actual = lines.map(edgeKey).sort();
    if (actual.some((key,i) => key !== wanted[i])) throw Error('連線與原始星圖不一致');
    return {stars:originalStars.map(s=>byName.get(s.en)),lines,source:'firebase'};
  } finally { clearTimeout(timer);signal?.removeEventListener('abort',abort); }
}
