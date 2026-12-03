// 星序圖鑑搜尋：建立獨立索引，不修改既有天文資料或星座圖。
(() => {
  // 少量同義詞索引，讓使用者不必知道完整的天文專有名詞。
  const aliases = {
    leo: '鐮刀星群 獅子座三重星系 春季大三角',
    virgo: '室女座 處女座 室女座星系團 春季大三角',
    bootes: '牧夫座 Boötes Bootes 春季大三角',
    cancer: '蜂巢星團 蜂巢星群 M44 鬼星團',
    lyra: '織女星 Vega 環狀星雲 戒指星雲 M57 夏季大三角',
    aquila: '牛郎星 河鼓二 Altair 七夕 夏季大三角',
    cygnus: '天津四 Deneb 北十字 黑洞 X-1 夏季大三角',
    scorpius: '天蠍座 Scorpion 心宿二 Antares 紅超巨星',
    andromeda: '仙女座星系 M31 銀河系 星系合併 星系融合 星系碰撞 星系相遇 星系交會 galaxy merger galactic collision 秋季四邊形',
    pegasus: '飛馬座 秋季四邊形',
    cassiopeia: '仙后座 W形 M形 W/M 超新星遺跡',
    perseus: '英仙座雙星團 大陵五 Algol 食雙星 食變 流星雨',
    orion: '獵戶腰帶三星 腰帶三星 獵戶座大星雲 M42 參宿四 參宿七 冬季大三角',
    taurus: '畢宿五 畢星團 昴星團 七姊妹星團 七姐妹星團 M45',
    gemini: '雙子座 北河二 北河三 雙生星辰',
    canis_major: '大犬座 天狼星 Sirius 天狼星雙星 白矮星 冬季大三角'
  };
  // NFKD 統一全半形與重音；忽略標點與空白，M 31、M31 等寫法都能命中。
  const normalize = value => String(value ?? '').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
  // 遞迴取出資料內的文字；不會把整個物件轉成 [object Object]。
  const texts = value => Array.isArray(value) ? value.flatMap(texts) : typeof value === 'string' ? [value] : [];
  window.XINGXU_BUILD_ATLAS_SEARCH = (catalog, details = {}, stars = []) => {
    // 每個星座建立名稱、所屬星點、天體、原本介紹及同義詞欄位。
    const index = catalog.map(s => {
      const d = details[s.id] || {};
      const ownStars = stars.filter(star => star.group === s.id);
      const names = [s.cn,s.en,s.id,...ownStars.flatMap(star=>[star.cn,star.en]),...texts(d.stars?.map(item=>item[0])),...texts(d.deep?.map(item=>item[0]))].map(normalize).filter(Boolean);
      const fields = [...names,...[s.tag,s.lead,s.seasonCN,d.star,d.recognize,d.history,d.mythtitle,d.mythlead,d.extra,aliases[s.id],...texts(d.stars),...texts(d.deep),...texts(d.chapters),...ownStars.map(star=>star.desc)].map(normalize).filter(Boolean)];
      return {s,names,fields};
    });
    return {find(value,season='all') {
      const phrase = normalize(value);
      const tokens = String(value ?? '').trim().split(/\s+/).map(normalize).filter(Boolean);
      const available = index.filter(row=>season==='all'||row.s.season===season);
      if (!phrase) return available.map(row=>row.s);
      // 完整星名或星座名稱直接找其所屬星座，不把其他星座的順帶提及混進結果。
      const exact = index.filter(row=>row.names.includes(phrase));
      if (exact.length) return exact.filter(row=>season==='all'||row.s.season===season).map(row=>row.s);
      // 天體編號是完整單位，避免 M 31 被拆成兩個無關的搜尋詞。
      const isObjectCode = /^(?:m|ngc|ic)\d+$/.test(phrase);
      // 名稱部分符合優先，再來是描述或同義詞；多個詞也可跨欄位比對。
      const scored = available.map(row=>({row,score:row.names.includes(phrase)?3:row.names.some(n=>n.includes(phrase))?2:row.fields.some(f=>f.includes(phrase))||(!isObjectCode&&tokens.every(t=>row.fields.some(f=>f.includes(t))))?1:0}));
      return scored.filter(item=>item.score>0).sort((a,b)=>b.score-a.score).map(item=>item.row.s);
    }};
  };
})();
