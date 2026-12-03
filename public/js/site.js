// ===== 星序原始碼學習註解｜site.js =====
// 本檔僅新增繁體中文解說；所有原始指令、資料、順序都保持不變。
// 看法：先看每行上方的「學習註解」，再對照緊接著的原始程式。
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
(() => {
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
  "use strict";
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const stars = window.XINGXU_CATALOG || [];
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
  const grid = document.querySelector("#starGrid"),
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    search = document.querySelector("#search"),
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
    buttons = [...document.querySelectorAll("[data-season]")],
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    count = document.querySelector("#resultCount"),
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    empty = document.querySelector("#empty");
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  let season = "all";
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
  const symbols = { spring: "✿", summer: "✧", autumn: "◇", winter: "❄" };
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function render() {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const term = search.value.trim().toLocaleLowerCase();
// 學習註解：從資料清單中挑出符合條件的項目。
    const matched = stars.filter(
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      (s) =>
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
        (season === "all" || s.season === season) &&
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
        [s.cn, s.en, s.tag, s.lead, s.seasonCN]
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          .join(" ")
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          .toLocaleLowerCase()
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
          .includes(term),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    );
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    grid.replaceChildren();
// 學習註解：重複處理多筆資料，直到迴圈完成。
    for (const s of matched) {
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const a = document.createElement("a");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      a.className = "star-card";
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      a.href = `${s.season}/constellation.html?id=${encodeURIComponent(s.id)}`;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const sym = document.createElement("div");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      sym.className = "star-symbol";
// 學習註解：更新元素內顯示的純文字內容。
      sym.textContent = symbols[s.season];
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const small = document.createElement("small");
// 學習註解：更新元素內顯示的純文字內容。
      small.textContent = `${s.emoji} ${s.seasonCN} · ${s.en.toUpperCase()}`;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const h = document.createElement("h3");
// 學習註解：更新元素內顯示的純文字內容。
      h.textContent = s.cn;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const p = document.createElement("p");
// 學習註解：更新元素內顯示的純文字內容。
      p.textContent = s.tag || s.lead;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
      const b = document.createElement("b");
// 學習註解：更新元素內顯示的純文字內容。
      b.textContent = "探索星座 ↗";
// 學習註解：把新建立的元素加入頁面或指定容器。
      a.append(sym, small, h, p, b);
// 學習註解：把新建立的元素加入頁面或指定容器。
      grid.append(a);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
    }
// 學習註解：更新元素內顯示的純文字內容。
    count.textContent = `找到 ${matched.length} 個星座`;
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    empty.hidden = matched.length !== 0;
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：依序處理清單中的每個項目。
  buttons.forEach((b) =>
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
    b.addEventListener("click", () => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      season = b.dataset.season;
// 學習註解：依序處理清單中的每個項目。
      buttons.forEach((x) => x.classList.toggle("active", x === b));
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      render();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    }),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  );
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  search.addEventListener("input", render);
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
  const nav = document.querySelector(".top nav"),
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    navBtn = document.querySelector("#navBtn");
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
  navBtn.addEventListener("click", () => {
// 學習註解：宣告變數並保存資料，讓後面的程式可以取用。
    const open = nav.classList.toggle("open");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    navBtn.setAttribute("aria-expanded", String(open));
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  });
// 學習註解：依照 CSS 選擇器找出所有符合條件的網頁元素。
  nav.querySelectorAll("a").forEach((a) =>
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
    a.addEventListener("click", () => {
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      nav.classList.remove("open");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
      navBtn.setAttribute("aria-expanded", "false");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    }),
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  );
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
  render();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
})();
