// ===== 星序原始碼學習註解｜complete-nav.js =====
// 本檔僅新增繁體中文解說；所有原始指令、資料、順序都保持不變。
// 看法：先看每行上方的「學習註解」，再對照緊接著的原始程式。
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
(function () {
// 學習註解：宣告一個可重複使用的函式；需要這項功能時就呼叫它。
  function add() {
// 學習註解：依照 CSS 選擇器找到指定的網頁元素。
    if (document.querySelector(".complete-return")) return;
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const a = document.createElement("a");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    a.className = "complete-return";
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    a.href = "../index.html";
// 學習註解：更新元素內顯示的純文字內容。
    a.textContent = "✦ 返回四季星空總覽";
// 學習註解：把新建立的元素加入頁面或指定容器。
    document.body.appendChild(a);
// 學習註解：使用 JavaScript 動態建立新的 HTML 元素。
    const links = document.createElement("div");
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
    links.className = "complete-seasons";
// 學習註解：設定元素內的 HTML 內容，讓畫面顯示新的資料。
    links.innerHTML =
// 學習註解：這一行是資料陣列或物件的一部分，提供網站顯示或計算所需的內容。
      '<span>切換季節</span><a href="../spring/index.html">🌸 春</a><a href="../summer/index.html">☀️ 夏</a><a href="../autumn/index.html">🍁 秋</a><a href="../winter/index.html">❄️ 冬</a>';
// 學習註解：把新建立的元素加入頁面或指定容器。
    document.body.appendChild(links);
// 學習註解：這個符號用來結束或分隔程式區塊、物件、陣列或函式呼叫。
  }
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  if (document.readyState === "loading")
// 學習註解：替網頁元素註冊事件；使用者操作時會執行對應函式。
    document.addEventListener("DOMContentLoaded", add);
// 學習註解：判斷條件，依照結果決定要執行哪一段程式。
  else add();
// 學習註解：依照這行的運算式或指令，處理資料並銜接前後程式流程。
})();
