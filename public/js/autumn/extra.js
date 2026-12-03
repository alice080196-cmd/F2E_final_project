// 從期中原本的互動函式移植；保留原有的互動內容和文字。
(() => {
let id;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 將期中互動探索獨立呈現，不再藏在補充資料的收合選單中。
const section = (n,title,body) => `<section class="detail-section" id="interactive-exploration"><h2 class="section-heading">${esc(title)}</h2><div class="legacy-extra">${body}</div></section>`;
const url = (k, story=false) => `${story?'story':'constellation'}.html?id=${k}`;
function interactive(k) {
  if (k === "pegasus")
    return section(
      "✦",
      "互動探索｜秋季四邊形",
      `<div class="panel"><p>四顆星中有三顆屬於飛馬座，另一顆壁宿二屬於仙女座。點選星名認識它們。</p><div class="star-actions">${[
        ["室宿一 Markab", "飛馬座 α 星，是四邊形的一角。"],
        ["室宿二 Scheat", "飛馬座 β 星，是一顆紅巨星。"],
        ["壁宿一 Algenib", "飛馬座 γ 星，位於四邊形一角。"],
        ["壁宿二 Alpheratz", "仙女座 α 星，也是通往仙女座星系的路標。"],
      ]
        .map(
          ([a, b], i) =>
            `<button class="star-choice" data-fact="${esc(b)}" aria-pressed="${i === 0}">${a}</button>`,
        )
        .join(
          "",
        )}</div><div class="note" id="star-fact">飛馬座 α 星，是四邊形的一角。</div><p class="tiny">星點圖為藝術示意，不代表精確方位。</p><a class="btn secondary" href="constellation.html?id=andromeda">前往仙女座 →</a></div>`,
    );
  if (k === "cassiopeia")
    return section(
      "✦",
      "互動探索｜W 與 M",
      `<div class="panel"><p>地球自轉讓 W 形星群在不同時刻呈現不同角度，按下按鈕切換觀看示意。</p><div class="w-wrap"><svg id="w-diagram" viewBox="0 0 520 190" role="img" aria-label="仙后座 W 形藝術示意"><path d="M50 120 L145 50 L250 125 L355 50 L470 120" stroke="#e4c994" stroke-width="3" fill="none"/>${[
        [50, 120],
        [145, 50],
        [250, 125],
        [355, 50],
        [470, 120],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff0bc"/>`)
        .join(
          "",
        )}</svg></div><button class="star-choice" id="flip-w">旋轉 180°｜切換 W / M 視角</button><p class="tiny">此功能示範方向變化，不是當下星空定位或北極星指向計算。</p></div>`,
    );
  if (k === "perseus")
    return section(
      "✦",
      "互動探索｜大陵五的食變",
      `<div class="panel"><p>調整示意進度，看看當較暗的伴星遮擋亮星時，觀測亮度如何下降。</p><div class="eclipse-visual"><div class="eclipse-main"></div><div class="eclipse-companion" id="eclipse-companion"></div></div><label for="eclipse-range">食變過程（教學模擬）</label><input id="eclipse-range" type="range" min="0" max="100" value="0" style="width:100%"><div class="note" id="eclipse-caption">伴星尚未遮擋主要亮星。</div><p class="tiny">大陵五實際主要食變週期約 2.867 天；此模型不是精確光變曲線。</p></div>`,
    );
  return section(
    "✦",
    "互動探索｜兩座星系的未來",
    `<div class="panel"><p>仙女座星系與銀河系目前相距約 250 萬光年。科學家仍在研究未來是否會相遇與合併。</p><div class="galaxy-stage"><span class="galaxy one" id="galaxy-one"></span><span class="galaxy two" id="galaxy-two"></span></div><div class="star-actions"><button class="star-choice" id="galaxy-now">現在</button><button class="star-choice" id="galaxy-future">未來數十億年（可能情境）</button></div><div class="note" id="galaxy-caption">目前兩座星系仍相距約 250 萬光年。</div><p class="tiny">此為概念動畫；星系的相遇與合併並非已確定的未來事件。</p></div>`,
  );
}
function network() {
  return `<div class="panel" style="margin:22px 0"><div class="eyebrow">CONNECTED MYTHS</div><h2>秋季神話人物關係圖</h2><p>從王后卡西歐佩亞的誇耀，到安朵美達被獻祭、珀耳修斯出手相救，以及飛馬在美杜莎死後誕生。點選人物探索故事。</p><div class="myth-network">${[
    ["cassiopeia", "👑 仙后座", "公主的母親"],
    ["andromeda", "✧ 仙女座", "等待救援的公主"],
    ["perseus", "⚔ 英仙座", "救出公主的英雄"],
    ["pegasus", "♞ 飛馬座", "美杜莎之血誕生的神馬"],
  ]
    .map(
      ([k, n, t]) =>
        `<a href="${url(k, true)}"><strong>${n}</strong><small>${t}</small></a>`,
    )
    .join("")}</div></div>`;
}
function initExtra() {
  document.querySelectorAll(".star-choice[data-fact]").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelector("#star-fact").textContent = b.dataset.fact;
      document
        .querySelectorAll(".star-choice[data-fact]")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    }),
  );
  const flip = document.querySelector("#flip-w");
  if (flip)
    flip.addEventListener("click", () => {
      const el = document.querySelector("#w-diagram");
      el.classList.toggle("flipped");
      flip.textContent = el.classList.contains("flipped")
        ? "旋轉回 W 形"
        : "旋轉 180°｜切換 W / M 視角";
    });
  const range = document.querySelector("#eclipse-range");
  if (range) {
    const f = () => {
      let p = +range.value;
      document.querySelector("#eclipse-companion").style.left =
        `calc(50% + ${(p - 50) * 3.5}px)`;
      document.querySelector("#eclipse-caption").textContent =
        p > 33 && p < 67
          ? "伴星正從亮星前方經過，觀測亮度降低。"
          : "伴星未遮擋主要亮星，觀測亮度較高。";
    };
    range.addEventListener("input", f);
    f();
  }
  const future = document.querySelector("#galaxy-future"),
    now = document.querySelector("#galaxy-now");
  if (future) {
    future.addEventListener("click", () => {
      document.querySelector(".galaxy-stage").classList.add("approach");
      document.querySelector("#galaxy-caption").textContent =
        "可能情境：兩座星系近距離交會，甚至合併；模擬結果仍有不確定性。";
    });
    now.addEventListener("click", () => {
      document.querySelector(".galaxy-stage").classList.remove("approach");
      document.querySelector("#galaxy-caption").textContent =
        "目前兩座星系仍相距約 250 萬光年。";
    });
  }
}

window.XINGXU_EXTRA = { mount(k){ id=k; return interactive(k); }, bind(){initExtra();}, network };
})();
