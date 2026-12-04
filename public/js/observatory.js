// ===== 星序原始碼學習註解｜observatory.js =====
// 本檔僅新增繁體中文解說；所有原始指令、資料、順序都保持不變。
// 看法：先看每行上方的「學習註解」，再對照緊接著的原始程式。
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
(() => {
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
  "use strict";
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const stars = window.XINGXU_STARS || [],
// 學習註解：使用 id 取得網頁上指定的元素。
    canvas = document.getElementById("sky"),
// 學習註解：使用 id 取得網頁上指定的元素。
    vp = document.getElementById("viewport"),
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx = canvas.getContext("2d");
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const seasonMap = {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    spring: "春季",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    summer: "夏季",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    autumn: "秋季",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    winter: "冬季",
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const groups = {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    spring: ["leo", "virgo", "bootes", "cancer"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    summer: ["lyra", "aquila", "cygnus", "scorpius"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    autumn: ["andromeda", "pegasus", "cassiopeia", "perseus"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    winter: ["orion", "taurus", "gemini", "canis_major"],
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const links = window.XINGXU_CONSTELLATION_LINES || [];
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
  const byName = Object.fromEntries(stars.map((s) => [s.en, s]));
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  let centerRA = 90,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerDec = 15,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    fov = 100,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    showLines = true,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    showLabels = true,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    selected = null,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    activeAsterism = null,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    projected = [];
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  let W = 0,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    H = 0,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    dpr = 1,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    down = null,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    drag = false;
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const rand = (n) => {
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    const x = Math.sin(n * 127.1 + 23.8) * 43758.5453;
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    return x - Math.floor(x);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const bg = []; // No synthetic points presented as astronomical stars.
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function resize() {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const r = vp.getBoundingClientRect();
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    W = Math.max(300, r.width);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    H = Math.max(250, r.height);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    dpr = Math.min(window.devicePixelRatio || 1, 2);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    canvas.width = Math.round(W * dpr);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    canvas.height = Math.round(H * dpr);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function pos(s) {
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    const rad = Math.PI / 180,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      d = (s.ra - centerRA) * rad,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      lat = s.dec * rad,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      lat0 = centerDec * rad;
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    const c = Math.max(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      -1,
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      Math.min(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        1,
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        Math.sin(lat0) * Math.sin(lat) +
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
          Math.cos(lat0) * Math.cos(lat) * Math.cos(d),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      ),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    );
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    const ang = Math.acos(c),
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      k = ang < 1e-9 ? 1 : ang / Math.sin(ang);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    const east = (k * Math.cos(lat) * Math.sin(d)) / rad,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      north =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        (k *
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
          (Math.cos(lat0) * Math.sin(lat) -
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
            Math.sin(lat0) * Math.cos(lat) * Math.cos(d))) /
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        rad;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const scale = W / fov;
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return { x: W / 2 - east * scale, y: H / 2 - north * scale };
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function visible(p, margin = 25) {
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return (
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      p.x >= -margin && p.x <= W + margin && p.y >= -margin && p.y <= H + margin
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    );
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function glow(x, y, r, color) {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    g.addColorStop(0, color);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    g.addColorStop(1, "rgba(0,0,0,0)");
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.fillStyle = g;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.beginPath();
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    ctx.arc(x, y, r, 0, Math.PI * 2);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.fill();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function render() {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (!W) return;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.clearRect(0, 0, W, H);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    const grad = ctx.createRadialGradient(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      W * 0.47,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      H * 0.42,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      5,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      W * 0.5,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      H * 0.5,
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      Math.max(W, H) * 0.76,
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    );
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    grad.addColorStop(0, "rgba(10,15,28,.58)");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    grad.addColorStop(0.55, "rgba(6,9,20,.58)");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    grad.addColorStop(1, "rgba(3,5,13,.70)");
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.fillStyle = grad;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    ctx.fillRect(0, 0, W, H);
    // No unverified stars are plotted.
// 學習註解：依序處理清單中的每個項目。
    bg.forEach((s, i) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const p = pos(s);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (!visible(p, 2)) return;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.fillStyle =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        s.hue > 0.82 ? "rgba(255,222,185,.46)" : "rgba(194,214,247,.36)";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.beginPath();
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      ctx.arc(p.x, p.y, s.mag > 0.93 ? 1.15 : 0.48, 0, Math.PI * 2);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.fill();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    });
    // Coordinate grid hidden: straight RA/Dec lines would be misleading under spherical projection.
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (showLines) {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.strokeStyle = "rgba(224,188,123,.40)";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.lineWidth = 1.15;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.setLineDash([5, 5]);
// 學習註解：依序處理清單中的每個項目。
      links.forEach(([a, b]) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const sa = byName[a],
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          sb = byName[b];
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        if (!sa || !sb || Math.abs(wrap(sa.ra - sb.ra)) > 35) return;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const pa = pos(sa),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          pb = pos(sb);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        if (Math.abs(pa.x - pb.x) > W * 0.8) return;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.beginPath();
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.moveTo(pa.x, pa.y);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.lineTo(pb.x, pb.y);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.stroke();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      });
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.setLineDash([]);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (activeAsterism) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const names = activeAsterism.names,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        coords = names
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
          .map((n) => byName[n])
// 學習註解：從資料清單中挑出符合條件的項目。
          .filter(Boolean)
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
          .map(pos);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (coords.length === names.length) {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.save();
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.strokeStyle = "#f1ca7d";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.lineWidth = 2.1;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.setLineDash([7, 5]);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.beginPath();
// 學習註解：依序處理清單中的每個項目。
        coords.forEach((pt, i) =>
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
          i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
        );
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.closePath();
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.stroke();
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.setLineDash([]);
// 學習註解：依序處理清單中的每個項目。
        coords.forEach((pt) => {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
          ctx.beginPath();
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
          ctx.arc(pt.x, pt.y, 11, 0, 2 * Math.PI);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
          ctx.stroke();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        });
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.restore();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      }
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    projected = [];
// 學習註解：依序處理清單中的每個項目。
    stars.forEach((s) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const p = pos(s);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (!visible(p, 15)) return;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      projected.push({ ...p, star: s });
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const r =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        s.featured === true
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          ? clamp(5.5 - s.mag * 0.8, 3.2, 7.5)
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          : clamp(3.6 - s.mag * 0.8, 1.5, 5.0);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const warm = [
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        "Betelgeuse",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        "Antares",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        "Aldebaran",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        "Arcturus",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        "Pollux",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        "Mirach",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      ].includes(s.en);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const c = warm ? "#ffd3a4" : "#dbeeff";
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      glow(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        p.x,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        p.y,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        r * 5,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        warm ? "rgba(255,164,108,.20)" : "rgba(153,199,255,.19)",
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      );
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.fillStyle = c;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.beginPath();
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
      ctx.fill();
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (selected === s) {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.strokeStyle = "#f4cf87";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.lineWidth = 1.8;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.setLineDash([4, 4]);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.beginPath();
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        ctx.arc(p.x, p.y, 15, 0, Math.PI * 2);
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.stroke();
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.setLineDash([]);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      }
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (showLabels && s.cn && (s.mag < 1.5 || selected === s) && fov < 160) {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.font = "12px sans-serif";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.textAlign = "left";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.fillStyle = "#e6d4b3";
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
        ctx.fillText(s.cn, p.x + 10, p.y - 8);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    });
// 學習註解：使用 id 取得網頁上指定的元素。
    document.getElementById("centerLabel").textContent =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      `RA ${(centerRA / 15).toFixed(1)}h · Dec ${centerDec >= 0 ? "+" : ""}${centerDec.toFixed(1)}°`;
// 學習註解：使用 id 取得網頁上指定的元素。
    document.getElementById("fovLabel").textContent =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      `視野寬度 ${fov.toFixed(0)}°`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function info(s) {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    activeAsterism = null;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    selected = s;
// 學習註解：使用 id 取得網頁上指定的元素。
    const el = document.getElementById("starInfo");
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const cn = s.group
// 學習註解：從資料中找出第一筆符合條件的項目。
      ? Object.entries(groups).find(([_, ids]) => ids.includes(s.group))?.[0]
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      : null;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const groupLabel = {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      leo: "獅子座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      virgo: "室女座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      bootes: "牧夫座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      cancer: "巨蟹座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      lyra: "天琴座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      aquila: "天鷹座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      cygnus: "天鵝座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      scorpius: "天蠍座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      andromeda: "仙女座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      pegasus: "飛馬座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      cassiopeia: "仙后座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      perseus: "英仙座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      orion: "獵戶座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      taurus: "金牛座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      gemini: "雙子座",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      canis_major: "大犬座",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    }[s.group];
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    el.replaceChildren();
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const title = document.createElement("h2");
// 學習註解：更新元素內顯示的純文字內容。
    title.textContent = s.cn;
// 學習註解：把新建立的元素加入頁面或指定容器。
    el.append(title);
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const latin = document.createElement("div");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    latin.className = "obs-name-en";
// 學習註解：更新元素內顯示的純文字內容。
    latin.textContent = s.en;
// 學習註解：把新建立的元素加入頁面或指定容器。
    el.append(latin);
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const meta = document.createElement("div");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    meta.className = "obs-meta";
// 學習註解：設定元素內的 HTML 內容，讓畫面顯示新的資料。
    meta.innerHTML = `<b>所屬星座：</b>${groupLabel || "其他星座"}<br><b>視星等（約）：</b>${s.mag.toFixed(2)}<br><b>赤經（J2000）：</b>${(s.ra / 15).toFixed(3)}h<br><b>赤緯（J2000）：</b>${s.dec >= 0 ? "+" : ""}${s.dec.toFixed(3)}°`;
// 學習註解：把新建立的元素加入頁面或指定容器。
    el.append(meta);
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const desc = document.createElement("p");
// 學習註解：更新元素內顯示的純文字內容。
    desc.textContent = s.desc;
// 學習註解：把新建立的元素加入頁面或指定容器。
    el.append(desc);
    // 2.8：由選中的星點前往生命劇場，不更動星圖運算。
    const lifeLink=document.createElement('a');lifeLink.className='obs-link';lifeLink.href='stellar-life.html?star='+encodeURIComponent(s.en==='Alpheratz (Pegasus)'?'Alpheratz':s.en);lifeLink.textContent='✦ 探索這顆恆星的一生';el.append(lifeLink);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (cn) {
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const link = document.createElement("a");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      link.className = "obs-link";
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      link.href = `${cn}/constellation.html?id=${s.group}`;
// 學習註解：更新元素內顯示的純文字內容。
      link.textContent = `探索${groupLabel} ↗`;
// 學習註解：把新建立的元素加入頁面或指定容器。
      el.append(link);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function focus(s) {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerRA = s.ra;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerDec = clamp(s.dec, -75, 75);
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    fov = Math.min(fov, 75);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    info(s);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function zoom(mult) {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    fov = clamp(fov * mult, 18, 300);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointerdown", (e) => {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    canvas.setPointerCapture(e.pointerId);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    down = { x: e.clientX, y: e.clientY, ra: centerRA, dec: centerDec };
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    drag = false;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointermove", (e) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (!down) return;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const dx = e.clientX - down.x,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      dy = e.clientY - down.y;
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    if (Math.hypot(dx, dy) > 5) drag = true;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const factor = fov / W;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerRA =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      (((down.ra +
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        (dx * factor) / Math.max(0.2, Math.cos((centerDec * Math.PI) / 180))) %
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        360) +
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        360) %
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      360;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerDec = clamp(down.dec + dy * factor, -78, 78);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointerup", (e) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (!down) return;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    down = null;
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (drag) return;
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    const rect = canvas.getBoundingClientRect(),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      x = e.clientX - rect.left,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      y = e.clientY - rect.top;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const match = projected
// 學習註解：從資料清單中挑出符合條件的項目。
      .filter((p) => p.star.featured === true)
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      .map((p) => ({ ...p, dist: Math.hypot(p.x - x, p.y - y) }))
// 學習註解：按照指定規則替資料排序。
      .sort((a, b) => a.dist - b.dist)[0];
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
    if (match && match.dist < Math.max(19, 27 - fov / 20)) info(match.star);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointercancel", () => (down = null));
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener(
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "wheel",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    (e) => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      e.preventDefault();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      zoom(e.deltaY > 0 ? 1.12 : 0.89);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    },
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    { passive: false },
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  );
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("keydown", (e) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (e.key === "+" || e.key === "=") zoom(0.86);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (e.key === "-") zoom(1.16);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const step = fov * 0.07;
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (e.key === "ArrowLeft") centerRA = (centerRA - step + 360) % 360;
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (e.key === "ArrowRight") centerRA = (centerRA + step) % 360;
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (e.key === "ArrowUp") centerDec = clamp(centerDec + step, -78, 78);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (e.key === "ArrowDown") centerDec = clamp(centerDec - step, -78, 78);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
  // Two-finger touch pinch (pointer events; pointerdown single-finger drag remains supported).
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const touches = new Map();
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  let pinchDist = null;
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointerdown", (e) => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (touches.size === 2) {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      down = null;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      pinchDist = null;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointermove", (e) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (!touches.has(e.pointerId)) return;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (touches.size === 2) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const [a, b] = [...touches.values()],
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        dist = Math.hypot(a.x - b.x, a.y - b.y);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (pinchDist) zoom(pinchDist / dist);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      pinchDist = dist;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      down = null;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const clearTouch = (e) => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    touches.delete(e.pointerId);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    pinchDist = null;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointerup", clearTouch);
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  canvas.addEventListener("pointercancel", clearTouch);
// 學習註解：使用 id 取得網頁上指定的元素。
  document.getElementById("lines").onclick = (e) => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    showLines = !showLines;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    e.currentTarget.setAttribute("aria-pressed", String(showLines));
// 學習註解：更新元素內顯示的純文字內容。
    e.currentTarget.textContent = "✧ 星座連線：" + (showLines ? "開" : "關");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：使用 id 取得網頁上指定的元素。
  document.getElementById("labels").onclick = (e) => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    showLabels = !showLabels;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    e.currentTarget.setAttribute("aria-pressed", String(showLabels));
// 學習註解：更新元素內顯示的純文字內容。
    e.currentTarget.textContent = "✦ 亮星名稱：" + (showLabels ? "開" : "關");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：使用 id 取得網頁上指定的元素。
  document.getElementById("zoomIn").onclick = () => zoom(0.78);
// 學習註解：使用 id 取得網頁上指定的元素。
  document.getElementById("zoomOut").onclick = () => zoom(1.28);
// 學習註解：使用 id 取得網頁上指定的元素。
  document.getElementById("reset").onclick = () => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerRA = 90;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    centerDec = 15;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    fov = 100;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    selected = null;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    activeAsterism = null;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：使用 id 取得網頁上指定的元素。
  const quick = document.getElementById("quickStars");
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  [
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Betelgeuse",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Sirius",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Vega",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Arcturus",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Antares",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Deneb",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Alpheratz",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
    "Polaris",
// 學習註解：依序處理清單中的每個項目。
  ].forEach((name) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const s = byName[name];
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (!s) return;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const b = document.createElement("button");
// 學習註解：更新元素內顯示的純文字內容。
    b.textContent = s.cn;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    b.onclick = () => focus(s);
// 學習註解：把新建立的元素加入頁面或指定容器。
    quick.append(b);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const asterisms = [
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      label: "春季大三角",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      names: ["Arcturus", "Spica", "Regulus"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      note: "本網站採用大角星、角宿一、軒轅十四的春季大三角版本；部分星圖以五帝座一代替軒轅十四。",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    },
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      label: "夏季大三角",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      names: ["Vega", "Deneb", "Altair"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      note: "織女星、天津四、牛郎星。",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    },
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      label: "秋季四邊形",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      names: ["Alpheratz", "Scheat", "Markab", "Algenib"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      note: "飛馬座大四邊形，其中壁宿二屬於仙女座。",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    },
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      label: "冬季大三角",
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      names: ["Betelgeuse", "Sirius", "Procyon"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      note: "參宿四、天狼星、南河三。",
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    },
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  ];
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
  const astTitle = document.createElement("div");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  astTitle.className = "obs-asterism-heading";
// 學習註解：更新元素內顯示的純文字內容。
  astTitle.textContent = "✧ 四季代表星群";
// 學習註解：把新建立的元素加入頁面或指定容器。
  quick.append(astTitle);
// 學習註解：依序處理清單中的每個項目。
  asterisms.forEach((group) => {
// 學習註解：從資料清單中挑出符合條件的項目。
    const missing = group.names.filter((n) => !byName[n]);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (missing.length) return;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const b = document.createElement("button");
// 學習註解：更新元素內顯示的純文字內容。
    b.textContent = group.label;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    b.className = "obs-asterism-button";
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    b.onclick = () => {
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      const ss = group.names.map((n) => byName[n]);
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      const a = ss.map((x) => (x.ra * Math.PI) / 180),
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
        dec = ss.map((x) => x.dec);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const meanRA =
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
        ((Math.atan2(
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
          a.reduce((v, x) => v + Math.sin(x), 0),
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
          a.reduce((v, x) => v + Math.cos(x), 0),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        ) *
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          180) /
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
          Math.PI +
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          360) %
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        360;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      centerRA = meanRA;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      centerDec = dec.reduce((x, y) => x + y, 0) / dec.length;
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      const raSpan = Math.max(
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
        ...ss.map(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          (x) =>
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
            Math.abs(wrap(x.ra - centerRA)) *
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
            Math.cos((centerDec * Math.PI) / 180),
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        ),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      );
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      const decSpan = Math.max(...ss.map((x) => Math.abs(x.dec - centerDec)));
// 學習註解：使用 JavaScript 內建的數學函式進行座標、距離或數值計算。
      fov = clamp(Math.max(raSpan * 2.9, decSpan * 3.7, 35), 35, 160);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      selected = null;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      activeAsterism = group;
// 學習註解：使用 id 取得網頁上指定的元素。
      const infoEl = document.getElementById("starInfo");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      infoEl.replaceChildren();
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const h = document.createElement("h2");
// 學習註解：更新元素內顯示的純文字內容。
      h.textContent = group.label;
// 學習註解：把新建立的元素加入頁面或指定容器。
      infoEl.append(h);
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const d = document.createElement("p");
// 學習註解：更新元素內顯示的純文字內容。
      d.textContent = group.note;
// 學習註解：把新建立的元素加入頁面或指定容器。
      infoEl.append(d);
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const detail = document.createElement("p");
// 學習註解：更新元素內顯示的純文字內容。
      detail.textContent = ss.map((x) => x.cn + "（" + x.en + "）").join("、");
// 學習註解：把新建立的元素加入頁面或指定容器。
      infoEl.append(detail);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      render();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    };
// 學習註解：把新建立的元素加入頁面或指定容器。
    quick.append(b);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  window.addEventListener("resize", resize);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  resize();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
})();
