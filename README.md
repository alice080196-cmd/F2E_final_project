# 星序 2.6｜動畫、神話故事、Vite / React 遷移開發版

以已驗收的 `F2E_HW_LYS_V2.5_Firebase(1).zip` 為基礎。原始網站檔案移入 `public/` 以保留既有 URL、圖片、全螢幕星圖及 Firebase；根目錄 `index.html` 是新的 Vite 入口。不要再用 Live Server 開啟根目錄 index.html。

## Windows / VS Code 啟動方式

1. 安裝 Node.js 22 LTS（或目前仍受支援、且符合 Vite 版本需求的 LTS），https://nodejs.org/ 。安裝後重開 VS Code。
2. 解壓縮 ZIP，使用 File → Open Folder 開啟含有 package.json 的 F2E_HW_LYS_V2.6_Firebase 資料夾。
3. Terminal → New Terminal，確認目前所在資料夾有 package.json。
4. 執行 `node -v`、`npm -v`，確認已安裝。
5. 第一次執行 `npm install`（需網路，會生成 package-lock.json 與 node_modules）。
6. 執行 `npm run dev`，使用 Terminal 顯示的 Local 網址（通常 http://localhost:5173/）。
7. 結束開發伺服器：Terminal 按 Ctrl+C。再次開發只需 npm run dev；套件清單變更時才重新 npm install。

如果 PowerShell 顯示 npm.ps1 執行原則錯誤，可使用 VS Code 終端機的 Command Prompt，或執行 `npm.cmd install` 及 `npm.cmd run dev`，不需降低整台電腦的安全設定。

## 正式上架與 PWA

`npm run build` 產生 dist；`npm run preview` 驗證打包結果。Netlify 可設定 Build command: npm run build、Publish directory: dist。GitHub Pages 請部署 dist，而不是原始 JSX 專案。Vite 相對 base 及 HashRouter 避免子路徑刷新時需要額外 SPA rewrite。

PWA 是本版新增的選用能力：只有正式 build 後且在安全來源（HTTPS / localhost）才註冊 Service Worker。先連線進入首頁，等 Service Worker 安裝完成；關閉網路後重開，應能讀取已快取的主程式、HTML、CSS、本機星點及背景。未瀏覽過的大型插畫、外部字型與外部連結不保證離線可用。Firebase 留言、回覆、匿名驗證不會被快取，離線不能寫入。實際安裝與離線重開仍待正式建置後測試。若開發時出現舊版快取，先停止使用正式預覽網址，回到 npm run dev 的網址；需要時可在 Chrome 開發人員工具 Application → Service Workers 解除註冊。

## Firebase 不用再改

`public/js/firebase-config.js`、`public/firebase/database.rules.json` 與 2.5 位元組完全一致。不需要重新匯入星點，不需要新增規則，不需要重新啟用匿名登入。網站仍然連接既有 Firebase 專案。觀測站原有 HTML、投影、工具列、教學與拖曳程式均未修改。留言板的寫入與即時監聽程式未修改。

## 檔案結構與老師要求對照

- `package.json`, `vite.config.js`：Vite 與 React 套件。老師上課範例未提供，本版依一般 Vite src/pages/components/state/services 結構整理，不宣稱完全符合老師個別命名規範。
- `src/main.jsx`：React 根元件、HashRouter、Redux Provider、QueryClientProvider。
- `src/pages/`：Home、Timeline（四季與神話總覽共用）、Catalog、Guide、About，使用 `.module.css` 與原版共用 CSS。
- 六個 React Router URL：`#/`、`#/seasons`、`#/myths`、`#/catalog`、`#/guide`、`#/about`。
- `src/state/store.js`：Redux Toolkit 管理圖鑑搜尋字詞與季節，跨頁保留；指南用 useState 控制標籤、季節及選擇星座；Corner 用 useState 控制回頂端。
- `src/services/astronomy.js` / `src/pages/Catalog.jsx`：React Query 的 useQuery 讀取 Firebase astronomy.json，快取及管理 loading/error，資料驗證失敗使用本機備援。原觀測站仍沿用原 loader；留言板仍沿用 Firebase 即時 SDK。
- `src/pages/Catalog.jsx`：Framer Motion 的 layout 動畫讓篩選後的結果平滑移位，減少動態效果偏好時停用。
- `public/js/myth-expanded.js`：16 星座 x 5 章的長篇資料，保留原標題與來源，補充古典文獻。每章兩段。原四季 data.js 保留不動，載入時覆蓋 chapters 正文和追加 references。
- `public/js/constellation-animation.js`：IntersectionObserver 觸發星點、線條及原插畫動畫。
- `public/js/page-transition.js`：一般同站跨文件連結星光淡出／進場，保留錨點和新分頁操作；觀測站 HTML 不變。
- `public/css/nebula.css`：新增動畫與故事進度線，共用背景與原版配色不變。
- `build/pwa.js`：正式建置後由實際 dist 檔案產生版本化離線快取，外部 Firebase 不快取。
- `.git`：已保存 2.5 原始快照及本次遷移 commit；執行 git log --oneline 可查看。npm install 產生 lock 檔後，可用 git add package-lock.json 與 git commit 保存版本。

## 驗收狀態

已完成程式碼：9 項基本技術均有對應的實作或現有功能；其中 6 個主要頁是真正 React 路由。星座介紹、神話內頁、觀測站、留言板仍是原始 HTML/JS 的獨立頁面，並不是全站完整 SPA。這是為了保留已驗收互動及畫面所採用的混合遷移方式。如果老師要求所有頁面皆為 React 元件，仍需下一階段遷移。Git 已實際建立提交歷史。

進階加分：Framer Motion layout 已寫入；PWA 已寫入建置邏輯，實機未驗證；手機版延續既有 RWD 和觀測站類 App 操作介面，是否符合老師獨立 App UI 評分需確認。現有後台可管理留言、回覆及匿名帳號，但未新增專用管理員表單 UI；未新增註冊帳號或登入後個人化 UI。這些需要另行設計，未擅自修改 Firebase 規則。

已測試：JS/JSX 語法解析、原 16 星座故事共 80 章分段與切換、16 個介紹頁亮星點擊、獅子座星圖動畫、故事手機版無水平溢出、React Query queryFn 模擬雲端資料與拒絕不合法回應、54 顆中英文搜尋 108 次、Git 歷史、ZIP 完整性。瀏覽器採直接注入現有 HTML / JS 並模擬 URL 查詢及 Firebase 回應，未連接或寫入真實資料庫。Google Fonts 未能下載，測試截圖使用系統備援字體，並非最終字型呈現。部分既有參考頁面無法開啟，新增正文使用既有故事資料、可查證古典文獻及原創中文改述，不聲稱逐一查閱所有連結。

限制：本環境 npm 連線 EAI_AGAIN，無法安裝依賴，因此無法在此完成真正 npm run build / React runtime / Framer Motion / PWA 實際整合驗收。請先在自己電腦依上述指令測試。2.5 版務必另存；若需要交作業，應先確認新版本 npm run build 成功、6 條路由可開、雲端留言與星點正常，再正式部署。
