// ===== 星序原始碼學習註解｜v2.js =====
// 本檔僅新增繁體中文解說；所有原始指令、資料、順序都保持不變。
// 看法：先看每行上方的「學習註解」，再對照緊接著的原始程式。
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
(() => {
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
  "use strict";
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const config = window.XINGXU_V2;
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  if (!config) return;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const season = location.pathname.match(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    /\/(spring|summer|autumn|winter)\//,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  )?.[1];
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  if (!season) return;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const names = {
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
  const ids = {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    spring: ["leo", "virgo", "bootes", "cancer"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    summer: ["lyra", "aquila", "cygnus", "scorpius"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    autumn: ["andromeda", "pegasus", "cassiopeia", "perseus"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
    winter: ["orion", "taurus", "gemini", "canis_major"],
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  }[season];
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const page = document.body.dataset.page;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const data = window.STARS;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const query = new URLSearchParams(location.search);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const id = ids.includes(query.get("id")) ? query.get("id") : ids[0];
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const e = (s) =>
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    String(s).replace(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const svgNS = "http://www.w3.org/2000/svg";
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function draw(k, mode = "both", mini = false) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const d = data[k],
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      shared = window.XINGXU_CONSTELLATION_CHART?.(k);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const bg = Array.from(
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
      { length: 35 },
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      (_, i) =>
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        `<circle cx="${(i * 137 + 47) % 600}" cy="${(i * 97 + 61) % 420}" r="${i % 5 ? 1 : 1.7}" fill="#dbe8fa" opacity=".42"/>`,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    ).join("");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (!shared) {
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
      return `<svg viewBox="0 0 600 420" role="img" aria-label="${e(d.cn)}觀測站尚無足夠星點"><rect width="600" height="420" fill="#0d1b38"/>${bg}<text x="300" y="205" text-anchor="middle" fill="#e5c88f" font-size="18">觀測站目前缺少此星座的完整座標</text></svg>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const { pts, edges } = shared;
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
    const byName = Object.fromEntries(pts.map((p) => [p.en, p]));
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const lines = edges
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      .map(([a, b]) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const x = byName[a],
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          y = byName[b];
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
        return `<line x1="${x.x}" y1="${x.y}" x2="${y.x}" y2="${y.y}" stroke="#a2ccef" stroke-width="1.8" opacity=".85"/>`;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      })
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      .join("");
    // Clickable stars are matched to the existing named-star descriptions, never by array index.
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const namedKeys = {
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      leo: ["Regulus", "Algieba", "Denebola"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      virgo: ["Spica", "Porrima", "Vindemiatrix"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      bootes: ["Arcturus", "Izar", "Nekkar"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      cancer: ["Altarf", "Asellus Borealis", "Asellus Australis"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      lyra: ["Vega", "Sheliak", "Epsilon Lyrae"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      aquila: ["Altair", "Alshain", "Tarazed", "Eta Aquilae"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      cygnus: ["Deneb", "Albireo", "61 Cygni"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      scorpius: ["Antares", "Shaula", "Lesath"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      andromeda: ["Alpheratz", "Mirach", "Almach"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      pegasus: ["Enif", "Markab", "Scheat", "Algenib"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      cassiopeia: ["Schedar", "Caph", "Gamma Cassiopeiae", "Ruchbah", "Segin"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      perseus: ["Mirfak", "Algol"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      orion: ["Rigel", "Betelgeuse", "Alnitak", "Alnilam", "Mintaka"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      taurus: ["Aldebaran", "Elnath"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      gemini: ["Pollux", "Castor", "Alhena"],
// 學習註解：這一行設定物件的一個欄位，保存星座資料或功能設定。
      canis_major: ["Sirius", "Adhara", "Wezen", "Mirzam", "VY Canis Majoris"],
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    };
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
    const named = pts.map((p) => (namedKeys[k] || []).indexOf(p.en));
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const dots = pts
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      .map((p, j) =>
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        named[j] >= 0
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          ? `<g class="v2-star" data-i="${named[j]}" tabindex="0" role="button" aria-label="查看${e(d.stars[named[j]][0])}"><circle cx="${p.x}" cy="${p.y}" r="18" fill="transparent"/><circle cx="${p.x}" cy="${p.y}" r="${p.mag < 1.5 ? 7 : 5}" fill="#fff1c4" stroke="#9bc8ec" stroke-width="1.6"/></g>`
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          : `<circle cx="${p.x}" cy="${p.y}" r="${p.mag < 2 ? 5.3 : 4}" fill="#dce9fb" stroke="#8cb5d6" stroke-width=".7"/>`,
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      )
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      .join("");
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return `<svg viewBox="0 0 600 420" role="img" aria-label="${e(d.cn)}星空觀測站同源星點與連線"><rect width="600" height="420" fill="#0d1b38"/>${bg}${lines}${dots}<text x="300" y="398" fill="#e5c88f" font-size="16" letter-spacing="5" text-anchor="middle">${e(d.en.toUpperCase())}</text></svg>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function chart(k, mini = false) {
// 學習註解：操作 Canvas 繪圖區或繪圖工具，更新星空畫面。
    return `<div class="v2-chart" data-k="${k}"><div class="v2-canvas">${draw(k, "stars", mini)}</div>${mini ? "" : `<div class="v2-feedback" aria-live="polite">點擊發亮且有介紹的星點，或下方亮星卡片，探索亮星 ✦</div><p class="v2-disclaimer">本圖與星空觀測站共用現有星點及連線資料；只開放已有介紹的亮星點選。</p>`}</div>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function bindChart(root) {
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
    root.querySelectorAll(".v2-chart").forEach((box) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const k = box.dataset.k;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const choose = (i) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const star = data[k].stars[i];
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
        if (!star) return;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        box
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
          .querySelectorAll(".v2-star")
// 學習註解：依序處理清單中的每個項目。
          .forEach((n) => n.classList.toggle("chosen", +n.dataset.i === i));
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
        const f = box.querySelector(".v2-feedback");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
        if (f)
// 學習註解：設定元素內的 HTML 內容，讓畫面顯示新的資料。
          f.innerHTML = `<strong>✦ ${e(star[0])}</strong><p>${e(star[1])}</p><small>其他輔助星點只用於構成星座形狀。</small>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      };
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const bind = () =>
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
        box.querySelectorAll(".v2-star").forEach((n) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
          const go = () => choose(+n.dataset.i);
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
          n.addEventListener("click", go);
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
          n.addEventListener("keydown", (ev) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
            if (ev.key === "Enter" || ev.key === " ") {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
              ev.preventDefault();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
              go();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
            }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          });
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        });
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
      box.querySelectorAll("[data-mode]").forEach((btn) =>
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
        btn.addEventListener("click", () => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          box
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
            .querySelectorAll("[data-mode]")
// 學習註解：依序處理清單中的每個項目。
            .forEach((b) => b.classList.toggle("active", b === btn));
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
          box.querySelector(".v2-canvas").innerHTML = draw(k, btn.dataset.mode);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          bind();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        }),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      );
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      bind();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    });
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function seasonArt() {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const p = config.patterns[season],
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      pts = p.coords;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const lines =
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
      pts.map((a) => a.join(",")).join(" ") + " " + pts[0].join(",");
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
    return `<div class="v2-season-art"><svg viewBox="0 0 560 400" role="img" aria-label="${p.title}示意圖"><rect width="560" height="400" rx="20" fill="#0c1b37"/>${Array.from({ length: 55 }, (_, i) => `<circle cx="${(i * 139 + 31) % 550}" cy="${(i * 71 + 19) % 390}" r="1" fill="#d7e9fa" opacity=".35"/>`).join("")}<polyline points="${lines}" fill="none" stroke="#e5c488" stroke-width="2.5" stroke-dasharray="4 7"/>${pts.map((a, i) => `<g class="v2-pattern-star" data-i="${i}" tabindex="0" role="button" aria-label="${p.names[i]}"><circle cx="${a[0]}" cy="${a[1]}" r="21" fill="transparent"/><circle cx="${a[0]}" cy="${a[1]}" r="7" fill="#fff0be"/><text x="${a[0]}" y="${a[1] + 29}" text-anchor="middle" fill="#f5e0b2" font-size="15">${p.names[i]}</text></g>`).join("")}<text x="280" y="380" fill="#e7c88e" text-anchor="middle" letter-spacing="3" font-size="19">${p.title}</text></svg><div class="v2-pattern-feedback">${p.sub} · 點選亮星認識位置</div><p class="v2-disclaimer">星群構圖為藝術示意，並非實際天球投影。</p></div>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function bindPattern(root) {
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
    root.querySelectorAll(".v2-pattern-star").forEach((el) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      const fn = () => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const p = config.patterns[season];
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
        root.querySelector(".v2-pattern-feedback").textContent =
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          `✦ ${p.names[+el.dataset.i]}｜${p.title}的代表亮星`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      };
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
      el.addEventListener("click", fn);
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
      el.addEventListener("keydown", (ev) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
        if (ev.key === "Enter" || ev.key === " ") {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          ev.preventDefault();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          fn();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
        }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      });
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    });
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function collage() {
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
    return `<div class="v2-collage">${ids.map((k) => `<a href="constellation.html?id=${k}" aria-label="前往${data[k].cn}介紹">${atlasPicture(k)}<span>${data[k].cn} · ${data[k].en}</span></a>`).join("")}</div>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
  // Artwork is independent of the observatory-backed interactive star chart.
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function atlasPicture(k) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const d = data[k];
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return `<div class="xx-atlas-image"><img src="../images/constellations/${k}.png" alt="${e(d.cn)}星座圖片" loading="lazy" onload="this.parentElement.classList.add('xx-loaded')" onerror="this.style.display='none'"><div class="xx-atlas-fallback">${e(d.cn)}圖片尚未放入</div></div>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
  // Deep-sky pictures: try common formats and keep the original schematic as fallback.
  // Each image belongs in images/deep-sky/{constellation}-{card number}.{extension}.
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function deepAsset(k, i, name) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const base = `../images/deep-sky/${k}-${i + 1}`;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const fallback = deepPicture(k, i, name);
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return `<div class="xx-deep-image"><img src="${base}.png" alt="${e(name)}天體圖片" loading="lazy" data-base="${base}" data-ext="0" onload="this.parentElement.classList.add('xx-loaded')" onerror="window.xingxuTryDeepImage(this)"><div class="xx-deep-placeholder">${fallback}</div></div>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  window.xingxuTryDeepImage = function(img) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const extensions = ['.png', '.jpg', '.jpeg', '.webp'];
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const next = Number(img.dataset.ext || 0) + 1;
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (next < extensions.length) {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      img.dataset.ext = String(next);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      img.src = img.dataset.base + extensions[next];
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    } else {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      img.style.display = 'none';
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  };
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function deepPicture(k, i, name) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const seed = (k.length * 17 + i * 29) % 100;
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const galaxy = /M\d|NGC|星系|銀河|星雲/.test(name);
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    let circles = Array.from({ length: 150 }, (_, n) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
      let x = (n * 113 + seed * 17) % 560,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        y = (n * 61 + seed * 19) % 180,
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        r = n % 7 === 0 ? 2 : 0.8;
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${n % 3 ? "#d4e4fa" : "#f3d8a1"}" opacity="${n % 5 === 0 ? ".8" : ".35"}"/>`;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    }).join("");
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return `<svg viewBox="0 0 560 180" role="img" aria-label="${e(name)}原創示意插畫，非天文實拍"><defs><radialGradient id="neb-${k}-${i}"><stop stop-color="${galaxy ? "#c2a4c8" : "#89b9d4"}" stop-opacity=".8"/><stop offset=".45" stop-color="#607ca9" stop-opacity=".38"/><stop offset="1" stop-color="#122442" stop-opacity="0"/></radialGradient></defs><rect width="560" height="180" fill="#0c1a35"/><ellipse cx="280" cy="90" rx="${galaxy ? 150 : 100}" ry="${galaxy ? 42 : 78}" transform="rotate(-19 280 90)" fill="url(#neb-${k}-${i})"/>${circles}<text x="280" y="163" fill="#e9d3a6" font-size="12" text-anchor="middle" letter-spacing="2">ORIGINAL SCHEMATIC ILLUSTRATION</text></svg>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function deepExplanation(name, desc) {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (/M\d|NGC/.test(name))
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
      return `M 是梅西耶天體目錄的編號，NGC 是新總星表的編號。這些代號用來識別星系、星團或星雲等深空天體，不是單顆恆星。${desc}`;
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return `這個深空天體位於${names[season]}星空的相關星座方向。${desc} 觀察深空天體通常需要合適的天空條件與觀測工具。`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function heroPicture(k) {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const d = data[k];
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
    return `<div class="xx-art-slot"><img src="../images/constellations/${k}.png" alt="${e(d.cn)}星座形象插畫" loading="eager" onload="this.parentElement.classList.add('xx-loaded')" onerror="this.style.display='none'"><div class="xx-art-fallback"><span class="xx-art-symbol">✦</span><strong>${e(d.cn)}</strong><span>${e(d.en.toUpperCase())}</span><small>星座圖片製作中 · 請將 ${k}.png 放入 images/constellations/</small></div></div>`;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function updateDetail() {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const hero = document.querySelector("section.hero");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (hero) {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      const art = hero.querySelector(".sky");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (art) art.outerHTML = heroPicture(id);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const feature = document.querySelector(".feature .diagram");
// 學習註解：設定元素內的 HTML 內容，讓畫面顯示新的資料。
    if (feature) feature.innerHTML = chart(id);
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
    const sections = [...document.querySelectorAll(".section")];
// 學習註解：從資料中找出第一筆符合條件的項目。
    const starSection = sections.find((s) =>
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      s.querySelector("h2")?.textContent.includes("值得認識的亮星"),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    );
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (starSection) {
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
      starSection.querySelectorAll(".card").forEach((card, i) => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        card.classList.add("v2-star-card");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        card.setAttribute("role", "button");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        card.tabIndex = 0;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        card.insertAdjacentHTML(
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
          "beforeend",
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
          '<span class="v2-cta">✦ 點擊在星圖中查看</span>',
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
        );
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const fn = () => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
          const box =
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
            document.querySelector(".feature .v2-chart") ||
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
            document.querySelector(".hero .v2-chart");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
          if (!box) return;
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
          const node = box.querySelector(`.v2-star[data-i="${i}"]`);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
          if (!node) {
// 學習註解：將運算結果回傳給呼叫這個函式的地方。
            return;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
          }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          node.dispatchEvent(new Event("click"));
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          box.scrollIntoView({ behavior: "smooth", block: "center" });
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
        };
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
        card.addEventListener("click", fn);
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
        card.addEventListener("keydown", (ev) => {
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
          if (ev.key === "Enter" || ev.key === " ") {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
            ev.preventDefault();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
            fn();
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
          }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        });
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      });
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
    // Place bright-star reference cards directly above the interactive star chart.
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (starSection) {
// 學習註解：從資料中找出第一筆符合條件的項目。
      const target = sections.find(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        (s) =>
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          s !== starSection &&
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
          (s.querySelector(".interactive-visual") ||
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
            s.querySelector(".feature .diagram")),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      );
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (target && target !== starSection) target.before(starSection);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：從資料中找出第一筆符合條件的項目。
    const deepSection = sections.find((s) =>
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      s.querySelector("h2")?.textContent.includes("遙遠的宇宙寶藏"),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    );
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (deepSection) {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      const guide = deepSection.querySelector(".guide");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (guide) {
// 學習註解：設定元素內的 HTML 內容，讓畫面顯示新的資料。
        guide.innerHTML = data[id].deep
// 學習註解：把清單中的每一筆資料轉換成需要的格式。
          .map(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
            ([name, desc], i) =>
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
              `<details class="panel v2-deep"><summary><span class="eyebrow">DEEP SKY DISCOVERY</span><h3>${e(name)}</h3><p>${e(desc)}</p><span class="v2-cta">＋ 展開簡短圖文介紹</span></summary><div class="v2-deep-body">${deepAsset(id, i, name)}<p>${e(deepExplanation(name, desc))}</p><p class="v2-disclaimer">Image source: Stellarium</p></div></details>`,
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
          )
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          .join("");
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      }
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    bindChart(document);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function updateHome() {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const hero = document.querySelector("section.hero");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (hero) {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      const art = hero.querySelector(".sky");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (art) art.outerHTML = seasonArt();
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      else {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
        const existing = hero.querySelector(".v2-season-art");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
        if (!existing) hero.insertAdjacentHTML("beforeend", seasonArt());
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
      }
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      bindPattern(hero);
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      const start = hero.querySelector('a[href="#explore"]');
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (start) start.href = "#atlas";
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const explore = document.querySelector("#explore");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (explore) explore.remove();
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const seasonsSection = document.querySelector("#seasons");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (seasonsSection) seasonsSection.remove();
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const atlas = document.querySelector("#atlas");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (atlas) {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
      const head = atlas.querySelector(".section-head");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
      if (head)
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
        head.querySelector("h2").textContent = names[season] + "星座圖鑑";
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
      atlas.querySelectorAll(".collection > a").forEach((card, i) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
        const k = ids[i];
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
        if (!k) return;
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
        const art = card.querySelector(".sky");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
        if (art) art.outerHTML = atlasPicture(k);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      });
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      bindChart(atlas);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
    // search result cards are rendered dynamically by the original app; replace their art on each input.
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    const search = document.querySelector("#search");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
    if (search)
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
      search.addEventListener("input", () => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        requestAnimationFrame(() => {
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
          document.querySelectorAll("#results > a").forEach((a) => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
            const k = new URL(a.href).searchParams.get("id");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
            if (!ids.includes(k)) return;
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
            const art = a.querySelector(".sky");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
            if (art) art.outerHTML = atlasPicture(k);
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          });
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        });
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      });
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  // 新版介面可直接取用原本的星圖、點擊綁定與深空圖片功能，不重新計算星點。
  window.XINGXU_UI = { chart, bindChart, deepAsset, deepExplanation };
  if (page === "detail") updateDetail();
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  if (page === "home") updateHome();
  // Consistent return links for every season, and a clearly labelled project status.
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
  const footer = document.querySelector("footer");
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  if (footer) footer.insertAdjacentHTML("beforeend", "");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
})();
