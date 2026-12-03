// 從期中原本的互動函式移植；保留原有的互動內容和文字。
(() => {
let id;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 將期中互動探索獨立呈現，不再藏在補充資料的收合選單中。
const section = (n,title,body) => `<section class="detail-section" id="interactive-exploration"><h2 class="section-heading">${esc(title)}</h2><div class="legacy-extra">${body}</div></section>`;
const url = (k, story=false) => `${story?'story':'constellation'}.html?id=${k}`;
function interactive(k) {
  if (k === "orion")
    return section(
      "✦",
      "互動探索｜獵戶腰帶三星",
      `<div class="panel"><p>點選三顆腰帶亮星，了解它們的特色。沿著腰帶向東南方延伸，還能找到天狼星。</p><div class="interactive-visual" id="interactive-visual" aria-live="polite">${visualMarkup(k, 0)}</div><div class="star-actions">${[
        ["參宿一 Alnitak", "位於腰帶一端，附近有馬頭星雲與火焰星雲。"],
        ["參宿二 Alnilam", "位於腰帶中央，是一顆藍超巨星。"],
        ["參宿三 Mintaka", "位於腰帶另一端，是多星系統。"],
      ]
        .map(
          ([a, b], i) =>
            `<button class="star-choice" data-fact="${esc(b)}" aria-pressed="${i === 0}">${a}</button>`,
        )
        .join(
          "",
        )}</div><div class="note" id="star-fact">位於腰帶一端，附近有馬頭星雲與火焰星雲。</div><a class="btn secondary" href="constellation.html?id=canis_major">沿腰帶找到大犬座 →</a></div>`,
    );
  if (k === "taurus")
    return section(
      "✦",
      "互動探索｜畢宿五與畢星團",
      `<div class="panel"><p>它們看起來在同一片 V 形星群中，實際距離卻不同。點選比較。</p><div class="interactive-visual" id="interactive-visual" aria-live="polite">${visualMarkup(k, 0)}</div><div class="star-actions"><button class="star-choice" data-fact="畢宿五約距離地球 65 光年，是較近的前景橙色巨星，不屬於畢星團。" aria-pressed="true">畢宿五 · 約 65 光年</button><button class="star-choice" data-fact="畢星團約距離地球 150 光年，是形成牛頭 V 形輪廓的疏散星團。">畢星團 · 約 150 光年</button></div><div class="note" id="star-fact">畢宿五約距離地球 65 光年，是較近的前景橙色巨星，不屬於畢星團。</div><a class="btn secondary" href="story.html?id=orion">閱讀獵戶座追逐七姊妹的神話 →</a></div>`,
    );
  if (k === "gemini")
    return section(
      "✦",
      "互動探索｜雙生星辰",
      `<div class="panel"><p>比較北河二與北河三：名字相近，恆星結構卻非常不同。</p><div class="interactive-visual" id="interactive-visual" aria-live="polite">${visualMarkup(k, 0)}</div><div class="star-actions"><button class="star-choice" data-fact="北河二 Castor：距離約 52 光年，肉眼看似一顆星，實際是六顆恆星組成的多星系統。" aria-pressed="true">北河二 Castor</button><button class="star-choice" data-fact="北河三 Pollux：距離約 34 光年，是雙子座最亮的橙色巨星。">北河三 Pollux</button></div><div class="note" id="star-fact">北河二 Castor：距離約 52 光年，肉眼看似一顆星，實際是六顆恆星組成的多星系統。</div><div class="note">☄ 雙子座流星雨通常在 12 月中旬達極大期，母體與 (3200) Phaethon 有關；ZHR 並非實際可見流星數。</div></div>`,
    );
  return section(
    "✦",
    "互動探索｜天狼星的雙星祕密",
    `<div class="panel"><p>切換「肉眼」與「雙星」模式，看看天狼星 A 與白矮星 B。</p><div class="interactive-visual" id="interactive-visual" aria-live="polite">${visualMarkup(k, 0)}</div><div class="star-actions"><button class="star-choice" data-fact="肉眼所見幾乎都是天狼星 A 的明亮星光；天狼星 B 太暗且太接近主星，肉眼無法分辨。" aria-pressed="true">肉眼觀察</button><button class="star-choice" data-fact="天狼星是一個雙星系統：天狼星 A 是 A 型主序星，天狼星 B 是白矮星，兩者相互繞行週期約 50 年。">雙星系統</button></div><div class="note" id="star-fact">肉眼所見幾乎都是天狼星 A 的明亮星光；天狼星 B 太暗且太接近主星，肉眼無法分辨。</div><a class="btn secondary" href="constellation.html?id=orion">回到獵戶座 →</a></div>`,
  );
}
function network() {
  return `<div class="panel" style="margin:22px 0"><div class="eyebrow">CONNECTED MYTHS</div><h2>冬季神話的星空連結</h2><p>獵戶座追逐金牛座的七姊妹，大犬座則被描繪成獵人的忠實夥伴；雙子座的兄弟故事訴說共享命運。</p><div class="myth-network">${[
    ["orion", "🏹 獵戶座", "巨人獵手"],
    ["taurus", "♉ 金牛座", "七姊妹與白牛"],
    ["gemini", "♊ 雙子座", "永恆兄弟"],
    ["canis_major", "🐕 大犬座", "獵人忠犬"],
  ]
    .map(
      ([k, n, t]) =>
        `<a href="${url(k, true)}"><strong>${n}</strong><small>${t}</small></a>`,
    )
    .join("")}</div></div>`;
}
function visualMarkup(k, n) {
  const dots = Array.from(
    { length: 48 },
    (_, i) =>
      `<circle cx="${(i * 79 + 23) % 600}" cy="${(i * 47 + 31) % 310}" r="${i % 8 === 0 ? 1.6 : 0.85}" fill="#dbeaff" opacity="${i % 3 === 0 ? 0.68 : 0.32}"/>`,
  ).join("");
  const shell = (inside, caption) =>
    `<div class="interactive-sky"><svg viewBox="0 0 600 310" role="img" aria-label="${caption}"><defs><radialGradient id="winterGlow"><stop offset="0" stop-color="#f8d999" stop-opacity=".5"/><stop offset="1" stop-color="#f8d999" stop-opacity="0"/></radialGradient><radialGradient id="blueGlow"><stop offset="0" stop-color="#b8ddff" stop-opacity=".5"/><stop offset="1" stop-color="#b8ddff" stop-opacity="0"/></radialGradient></defs>${dots}${inside}</svg><p class="visual-caption">${caption} · 教學示意，非精確星位或比例</p></div>`;
  const star = (x, y, r = 6, c = "#e6f2ff", active = false) =>
    `<circle cx="${x}" cy="${y}" r="${active ? 38 : 17}" fill="${active ? "url(#winterGlow)" : "url(#blueGlow)"}"/><circle cx="${x}" cy="${y}" r="${active ? r + 3 : r}" fill="${c}" stroke="${active ? "#ffe1a1" : "none"}" stroke-width="2"/>`;
  const label = (x, y, t) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="#e9d9b5" font-size="16">${t}</text>`;
  if (k === "orion") {
    const names = ["參宿一 · Alnitak", "參宿二 · Alnilam", "參宿三 · Mintaka"];
    const pos = [
      [165, 160],
      [300, 148],
      [435, 136],
    ];
    return shell(
      `<path d="M110 73 L165 160 L300 148 L435 136 L500 64 M165 160 L130 240 M435 136 L470 232" stroke="#9cb7d9" stroke-width="1.5" fill="none" stroke-dasharray="5 6" opacity=".65"/>${pos.map(([x, y], i) => star(x, y, 7, "#eaf6ff", n === i)).join("")}${star(110, 73, 5, "#f5b18a")}${star(500, 64, 5)}${star(130, 240, 5)}${star(470, 232, 5)}${label(pos[n][0], pos[n][1] - 50, names[n])}`,
      "點亮獵戶座腰帶三星",
    );
  }
  if (k === "taurus") {
    const pts = [
      [135, 65],
      [205, 125],
      [275, 202],
      [350, 125],
      [430, 65],
    ];
    return shell(
      `<path d="M135 65 L205 125 L275 202 L350 125 L430 65" stroke="#e0c18a" stroke-width="2" stroke-dasharray="5 6" fill="none"/>${pts.map(([x, y], i) => star(x, y, i === 2 ? 9 : 5, i === 2 ? "#f5a16b" : "#dbeaff", n === 0 ? i === 2 : i !== 2)).join("")}${label(300, 270, n === 0 ? "畢宿五 · 約 65 光年" : "畢星團 · 約 150 光年")}`,
      "探索 V 形牛頭與前景恆星",
    );
  }
  if (k === "gemini") {
    if (n === 0)
      return shell(
        `<ellipse cx="300" cy="151" rx="190" ry="94" stroke="#e4c58f" stroke-dasharray="6 7" fill="none" opacity=".6"/>${[
          [155, 135],
          [184, 150],
          [270, 102],
          [292, 124],
          [402, 174],
          [424, 194],
        ]
          .map(([x, y], i) =>
            star(
              x,
              y,
              6,
              i % 2 ? "#dcefff" : "#ffe6b5",
              i === 0 || i === 2 || i === 4,
            ),
          )
          .join("")}${label(300, 282, "北河二 Castor · 六顆恆星（三組雙星）")}`,
        "北河二多星系統結構",
      );
    return shell(
      `${star(300, 145, 26, "#f9b36e", true)}${label(300, 248, "北河三 Pollux · 橙色巨星")}`,
      "北河三橙色巨星",
    );
  }
  if (n === 0)
    return shell(
      `${star(300, 144, 22, "#eaf6ff", true)}${label(300, 248, "肉眼：明亮的天狼星 A")}`,
      "天狼星肉眼觀察",
    );
  return shell(
    `<ellipse cx="300" cy="146" rx="180" ry="86" stroke="#d5b983" stroke-width="2" stroke-dasharray="6 7" fill="none" opacity=".7"/>${star(240, 150, 22, "#eaf6ff", true)}${star(435, 106, 5, "#ffffff", true)}${label(240, 231, "天狼星 A")}${label(435, 64, "天狼星 B · 白矮星")}`,
    "天狼星雙星系統",
  );
}
function initExtra() {
  const buttons = [...document.querySelectorAll(".star-choice[data-fact]")];
  const visual = document.querySelector("#interactive-visual");
  const k = id;
  const update = (n) => {
    if (visual) visual.innerHTML = visualMarkup(k, n);
  };
  buttons.forEach((b, i) =>
    b.addEventListener("click", () => {
      const fact = document.querySelector("#star-fact");
      if (fact) fact.textContent = b.dataset.fact;
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      update(i);
    }),
  );
  if (buttons.length) update(0);
}

window.XINGXU_EXTRA = { mount(k){ id=k; return interactive(k); }, bind(){initExtra();} };
})();
