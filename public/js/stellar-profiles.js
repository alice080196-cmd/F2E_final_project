/* 2.9：教學路徑分類，不是個別天體的演化計算。
 * 星型依原站介紹與 https://www.star-facts.com/brightest-stars/ 的亮星分類初步整理。
 * 演化原理：https://science.nasa.gov/mission/webb/star-lifecycle/、https://science.nasa.gov/universe/stars/types/。
 * 多星系統僅示範可能的共同形成及軌道互動，不指定各成員的終點。
 */
(()=>{const profiles={};const add=(names,model,label,color,scale)=>names.split('|').forEach(n=>profiles[n]={model,label,color,scale});
add('Sun','solar','類太陽主序星',[255,211,136],.86);
add('Vega|Denebola|Alhena|Markab|Caph|Ruchbah|Elnath','medium','較熱的 A／B／F 型恆星或其演化階段；中質量單星比較模型',[193,220,255],1.05);
add('Altair','medium','快速自轉的 A 型恆星；扁球外觀示意',[225,233,255],.92);
add('Arcturus|Aldebaran|Pollux|Mirach|Scheat|Schedar|Vindemiatrix|Tarazed|Nekkar|Altarf|Asellus Australis','giant','已演化的巨星或亮巨星；低至中質量單星比較模型，結局仍取決於初始質量',[255,167,104],1.03);
add('Rigel|Deneb|Alnilam|Adhara|Mirzam|Bellatrix|Saiph|Sadr|Mirfak|Wezen|Canopus|Enif|Aludra|Shaula|Lesath','massive','高溫亮星或超巨星；高質量比較模型，非確定結局',[163,206,255],1.18);
add('Betelgeuse|Antares|VY Canis Majoris','redmassive','紅超巨星；高質量比較模型，外層膨脹與質量流失',[255,133,90],1.23);
add('Sirius','binary','天狼星 A 與白矮星 B；雙星演化比較模型',[211,231,255],1);
add('Regulus|Spica|Castor|Algieba|Algol|Almach|Porrima|Izar|Sheliak|Epsilon Lyrae|Alnitak|Mintaka|Alpheratz|Albireo|Alshain','binary','多星／視雙星觀測目標；此處只示範多星形成及可能的伴星互動',[195,220,255],1);
add('61 Cygni','coolbinary','低質量橙矮星雙星系統；長壽恆星的比較模型',[255,171,112],.72);
add('Gamma Cassiopeiae','diskstar','快速自轉、具有氣體盤的熱星；不預測最終結局',[167,205,255],1.07);
add('Eta Aquilae','variable','造父變星；示範恆星外層脈動，不指定最終結局',[255,216,153],1.12);
add('Algenib|Segin','hot','熱的藍白色恆星；不以光譜單獨推定死亡結局',[168,209,255],1.03);
add('Asellus Borealis','medium','較熱的恆星；中質量單星比較模型',[214,228,255],.9);
profiles.Vega.label='藍白色主序星；以中質量單星路徑示意';profiles.Denebola.label='白色 A 型主序星；中質量單星比較模型';profiles.Regulus.label='藍白色快速自轉的多星系統；以多星形成及伴星互動示意';profiles.Rigel.label='藍白超巨星；高質量演化比較模型';profiles.Deneb.label='藍白色高光度超巨星；高質量演化比較模型';profiles.Algieba.label='巨星雙星系統；多星形成及伴星影響比較模型';profiles.Algol.label='食變多星系統；伴星互動示意';profiles.Betelgeuse.label='紅超巨星與變星；高質量演化比較模型';profiles.Antares.label='紅超巨星；高質量演化比較模型（伴星不納入此動畫）';window.XINGXU_LIFE_PROFILES=profiles;})();
