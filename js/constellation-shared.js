// ===== 星序原始碼學習註解｜constellation-shared.js =====
// 本檔僅新增繁體中文解說；所有原始指令、資料、順序都保持不變。
// 看法：先看每行上方的「學習註解」，再對照緊接著的原始程式。
/* Single source: observatory-data.js and constellation-lines.js. */
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
window.XINGXU_CONSTELLATION_CHART = function (k) {
// 學習註解：從資料清單中挑出符合條件的項目。
  const all = (window.XINGXU_STARS || []).filter((s) => s.group === k);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  if (all.length < 2) return null;
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
  const lookup = Object.fromEntries(all.map((s) => [s.en, s]));
// 學習註解：從資料清單中挑出符合條件的項目。
  const edges = (window.XINGXU_CONSTELLATION_LINES || []).filter(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    ([a, b]) => lookup[a] && lookup[b],
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  );
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const base = all[0].ra;
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
  const coords = all.map((s) => ({
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    ...s,
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    xra: base + (((s.ra - base + 540) % 360) - 180),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  }));
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
  const raMin = Math.min(...coords.map((s) => s.xra)),
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
    raMax = Math.max(...coords.map((s) => s.xra));
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
  const decMin = Math.min(...coords.map((s) => s.dec)),
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
    decMax = Math.max(...coords.map((s) => s.dec));
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
  const dec0 = (((decMin + decMax) / 2) * Math.PI) / 180;
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
  const spanX = Math.max(0.5, (raMax - raMin) * Math.cos(dec0)),
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    spanY = Math.max(0.5, decMax - decMin);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
  const scale = Math.min(455 / spanX, 285 / spanY);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const midRA = (raMin + raMax) / 2,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    midDec = (decMin + decMax) / 2;
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
  const pts = coords.map((s) => ({
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    ...s,
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    x: 300 - (s.xra - midRA) * Math.cos(dec0) * scale,
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    y: 194 - (s.dec - midDec) * scale,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  }));
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
  return { pts, edges };
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
};
