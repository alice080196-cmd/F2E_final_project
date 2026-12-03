// 星點資料準備完成後，既有 SVG 圖鑑與 Canvas 觀測站才會開始繪製。
window.XINGXU_DATA_READY = (async () => {
  // 保留期中資料做備援；沒有網址時不發出任何網路請求。
  const url = window.XINGXU_FIREBASE_URL;
  // 記錄真正的來源，方便開發者在 Console 查詢，並不更動網站介面。
  const source = value => { window.XINGXU_DATA_SOURCE = value; return value; };
  if (!url) return source('local');
  // 在資料庫或網路無法回應時，中止等待以保護原有功能。
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    // Realtime Database 支援直接讀取 JSON；不需要在每個星座頁載入額外 SDK。
    const response = await fetch(url.replace(/\/$/, '') + '/astronomy.json', {signal:controller.signal, cache:'no-store'});
    if (!response.ok) throw Error('資料庫讀取失敗：HTTP ' + response.status);
    const cloud = await response.json();
    // 星點名稱與連線是原本互動程式的識別鍵，不能任意刪除或改名。
    const stars = cloud?.stars, lines = cloud?.lines;
    const originalStars = window.XINGXU_STARS, originalLines = window.XINGXU_CONSTELLATION_LINES;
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
    // 全部檢查通過後，才一次替換共用資料；失敗時不會只換到一半。
    window.XINGXU_STARS = originalStars.map(s => byName.get(s.en));
    window.XINGXU_CONSTELLATION_LINES = lines;
    console.info('星序：Firebase 星點資料已載入', stars.length, '筆星點／', lines.length, '條連線');
    return source('firebase');
  } catch (error) {
    console.warn('Firebase 無法讀取，改用本機星點資料。', error);
    return source('local');
  } finally {
    // 成功或失敗都清除計時器，避免留下不必要的工作。
    clearTimeout(timer);
  }
})();
