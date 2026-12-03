// 留言板採用 Firebase 官方模組 SDK；只在設定完成後動態載入。
// 這樣沒有後台的版本也能預覽畫面，不會假裝留言已送出。
const form = document.getElementById('guestForm');
const nickname = document.getElementById('nickname');
const message = document.getElementById('message');
const count = document.getElementById('messageCount');
const submit = document.getElementById('guestSubmit');
const feedback = document.getElementById('guestFeedback');
const connection = document.getElementById('guestConnection');
const list = document.getElementById('guestList');
const config = window.XINGXU_FIREBASE_CONFIG || {};
// 三個狀態分別代表網路、讀取權限及是否正在等待伺服器確認寫入。
let connected = false, readable = false, posting = false;
let backend = null;
// 每則留言各自保存回覆視窗、草稿與監聽器；其他人留言時不會清空正在輸入的回覆。
const threads = new Map();
let authPromise = null;
// 主留言與回覆共用同一個匿名登入流程，避免同時建立多個匿名帳號。
async function ensureAuth() {
  if (!authPromise) authPromise = (async () => {
    await backend.auth.authStateReady();
    if (!backend.auth.currentUser) await backend.signInAnonymously(backend.auth);
  })().finally(() => { authPromise = null; });
  return authPromise;
}
// 字數顯示與 HTML maxlength 使用相同的 JavaScript 字串長度。
message.addEventListener('input', () => { count.textContent = `${message.value.length} / 300`; });
// 只有已連線、讀取成功且未送出中的狀態才開放送出。
function updateButton() {
  submit.disabled = !(connected && readable && backend) || posting;
  // 回覆還需確認該串資料可讀，未發布新版規則時只會停用回覆，不影響主留言。
  for (const thread of threads.values()) thread.update();
}
// 使用 textContent 將留言視為普通文字；即使輸入 HTML 標籤也不會執行。
function empty(text) {
  const p = document.createElement('p');
  p.className = 'guest-empty';
  p.textContent = text;
  // 離開或失去主留言讀取權限時，解除舊回覆的即時監聽。
  for (const thread of threads.values()) thread.stop();
  threads.clear();
  list.replaceChildren(p);
}
// 共用安全文字元件：暱稱與留言皆用 textContent，不能執行 HTML。
function make(tag, className, content) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content !== undefined) el.textContent = content;
  return el;
}
// 以臺灣時間顯示 Firebase 的伺服器時間戳記。
function formatTime(time, value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return;
  time.dateTime = date.toISOString();
  time.textContent = new Intl.DateTimeFormat('zh-TW', {dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Taipei'}).format(date);
}
// 從查詢快照取出合法資料並保留 Firebase 自動產生的 ID。
function readEntries(snapshot) {
  const entries = [];
  snapshot.forEach(child => {
    const value = child.val();
    if (value && typeof value.nickname === 'string' && typeof value.text === 'string' && Number.isFinite(value.createdAt)) entries.push({id:child.key,value});
  });
  return entries;
}
// 每則主留言有獨立回覆區；預設收合，點開才讀取該串最新 50 筆，節省網路用量。
function createThread(id) {
  const article = make('article','guest-entry');
  const header = make('header');
  const title = make('h3');
  const time = make('time');
  const text = make('p');
  header.append(title,time);
  const toggle = make('button','reply-toggle','↳ 查看／回覆留言');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded','false');
  const panel = make('section','reply-panel');
  panel.id = 'reply-' + id;
  panel.hidden = true;
  toggle.setAttribute('aria-controls',panel.id);
  const heading = make('h4','reply-heading','回覆（最新 50 則）');
  const feed = make('div','reply-feed');
  const replyForm = make('form','reply-form');
  const nameLabel = make('label','', '回覆暱稱');
  const name = make('input');
  name.id = 'reply-name-' + id; nameLabel.htmlFor = name.id;
  name.type = 'text'; name.maxLength = 20; name.required = true; name.autocomplete = 'off';
  const bodyLabel = make('label','','回覆內容');
  const body = make('textarea');
  body.id = 'reply-text-' + id; bodyLabel.htmlFor = body.id;
  body.maxLength = 300; body.rows = 3; body.required = true; body.placeholder = '想回覆些什麼呢？';
  const counter = make('small','reply-count','0 / 300');
  const send = make('button','reply-send','✦ 送出回覆'); send.type = 'submit'; send.disabled = true;
  const note = make('p','reply-feedback'); note.setAttribute('role','status');
  replyForm.append(nameLabel,name,bodyLabel,body,counter,send,note);
  panel.append(heading,feed,replyForm); article.append(header,text,toggle,panel);
  let unsubscribe = null, ready = false, sending = false, active = true;
  const update = () => { send.disabled = !active || !connected || !readable || !backend || !ready || sending || !name.value.trim() || !body.value.trim(); };
  function stop() { if (unsubscribe) unsubscribe(); unsubscribe = null; ready = false; update(); }
  function startReplies() {
    if (!backend) return;
    feed.textContent = '正在讀取回覆…';
    const query = backend.query(backend.ref(backend.db,'replies/'+id),backend.orderByChild('createdAt'),backend.limitToLast(50));
    // 回覆依時間由舊到新呈現，方便閱讀對話；每筆同樣安全地轉成純文字。
    unsubscribe = backend.onValue(query,snapshot => {
      ready = true;
      const entries = readEntries(snapshot);
      const fragment = document.createDocumentFragment();
      for (const {value} of entries) {
        const row = make('div','reply-entry');
        const top = make('header'); const who = make('strong','',value.nickname); const when = make('time');
        formatTime(when,value.createdAt); top.append(who,when);
        row.append(top,make('p','',value.text)); fragment.append(row);
      }
      if (!entries.length) fragment.append(make('p','reply-empty','還沒有回覆，來開啟對話吧！'));
      feed.replaceChildren(fragment); update();
    },error => {
      ready = false; feed.textContent = '無法讀取回覆，請確認新版 Firebase 規則後，收合再開啟。';
      console.warn('星序回覆讀取失敗',error); update();
    });
  }
  toggle.addEventListener('click',() => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded',String(!panel.hidden));
    toggle.textContent = panel.hidden ? '↳ 查看／回覆留言' : '⌃ 收合回覆';
    if (panel.hidden) stop();
    else { if (!name.value) name.value = nickname.value.trim(); startReplies(); update(); }
  });
  name.addEventListener('input',update);
  body.addEventListener('input',() => { counter.textContent = `${body.value.length} / 300`; update(); });
  replyForm.addEventListener('submit',async event => {
    event.preventDefault();
    if (send.disabled || sending) return;
    const n = name.value.trim(), t = body.value.trim();
    if (!n || !t || n.length > 20 || t.length > 300) return;
    sending = true; update(); note.textContent = '正在送出回覆…';
    try {
      await ensureAuth();
      // 回覆與主留言分開儲存，不覆蓋原留言。規則也會確認原留言仍存在。
      await backend.set(backend.push(backend.ref(backend.db,'replies/'+id)),{nickname:n,text:t,createdAt:backend.serverTimestamp()});
      if (body.value.trim() === t) { body.value = ''; counter.textContent = '0 / 300'; }
      note.textContent = '回覆已送出！';
    } catch (error) {
      console.warn('星序回覆送出失敗',error); note.textContent = '回覆未送出，請確認連線與新版規則。';
    } finally { sending = false; update(); }
  });
  return {article,update,stop(){active=false;stop();},setValue(value){title.textContent='✦ '+value.nickname;text.textContent=value.text;formatTime(time,value.createdAt);}};
}
// 主留言即時更新時，以 ID 保留已開啟的回覆區和草稿，移除不存在的留言才解除監聽。
function render(snapshot) {
  const entries = readEntries(snapshot).reverse();
  if (!entries.length) { empty('目前還沒有留言，來留下第一則吧！'); return; }
  const ids = new Set(entries.map(entry=>entry.id));
  for (const [id,thread] of threads) if (!ids.has(id)) {thread.stop();thread.article.remove();threads.delete(id);}
  list.querySelector('.guest-empty')?.remove();
  let cursor = list.firstElementChild;
  for (const {id,value} of entries) {
    if (!threads.has(id)) threads.set(id,createThread(id));
    const thread = threads.get(id); thread.setValue(value);
    // 只有順序真的改變才移動節點，保留輸入焦點及已輸入的內容。
    if (thread.article !== cursor) list.insertBefore(thread.article,cursor);
    cursor = thread.article.nextElementSibling;
  }
}
// 瀏覽者不需要註冊；真正送出留言時才建立匿名驗證身分。
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!backend || !connected || !readable || posting) return;
  const name = nickname.value.trim(), text = message.value.trim();
  if (!name || !text || name.length > 20 || text.length > 300) {
    feedback.textContent = '請輸入 1～20 字暱稱與 1～300 字留言。';
    return;
  }
  posting = true;
  updateButton();
  feedback.textContent = '正在送出，等待伺服器確認…';
  try {
    // 若同一瀏覽器已有匿名身分，直接使用，不必每次建立新帳號。
    await ensureAuth();
    // push 產生獨立的留言 ID；set 的 Promise 只有伺服器接受後才會完成。
    await backend.set(backend.push(backend.messages), {nickname:name,text,createdAt:backend.serverTimestamp()});
    // 保留使用者送出途中另外輸入的新草稿，不意外清除它。
    if (message.value.trim() === text) { message.value = ''; count.textContent = '0 / 300'; }
    feedback.textContent = '留言已送出，謝謝你的分享！';
  } catch (error) {
    console.warn('星序留言送出失敗',error);
    feedback.textContent = '留言未送出，請確認網路、匿名驗證與資料庫規則後再試。';
  } finally {
    posting = false;
    updateButton();
  }
});
// 初始化雲端服務，未設定時停在清楚的提示，不使用假的本機公開留言。
async function start() {
  if (!config.apiKey || !config.projectId || !config.appId || !config.databaseURL) {
    connection.textContent = '尚未連接 Firebase';
    empty('留言板已準備完成。連接 Firebase 後，就可以查看與送出留言。');
    feedback.textContent = '目前是未連線預覽，留言送出功能尚未啟用。';
    return;
  }
  try {
    // 固定 SDK 版本，避免未來更新在不知情的情況下改變 API。
    const [appSDK, authSDK, dbSDK] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/12.19.0/firebase-database.js')
    ]);
    const app = appSDK.initializeApp(config);
    const auth = authSDK.getAuth(app);
    const db = dbSDK.getDatabase(app);
    const messages = dbSDK.ref(db,'messages');
    backend = {auth,messages,db,ref:dbSDK.ref,query:dbSDK.query,orderByChild:dbSDK.orderByChild,limitToLast:dbSDK.limitToLast,onValue:dbSDK.onValue,signInAnonymously:authSDK.signInAnonymously,push:dbSDK.push,set:dbSDK.set,serverTimestamp:dbSDK.serverTimestamp};
    // .info/connected 是 Firebase 本身的連線狀態，不單純依賴瀏覽器的 online 事件。
    dbSDK.onValue(dbSDK.ref(db,'.info/connected'), snapshot => {
      connected = snapshot.val() === true;
      connection.textContent = connected ? (readable ? '即時連線中' : '正在讀取…') : '連線中斷／重新連線中';
      updateButton();
    });
    // 與資料庫規則對應：以 createdAt 排序，只讀最新 50 則。
    const recent = dbSDK.query(messages,dbSDK.orderByChild('createdAt'),dbSDK.limitToLast(50));
    // onValue 會在其他人留言或管理員刪除留言時自動更新畫面。
    dbSDK.onValue(recent, snapshot => {
      readable = true;
      if (connected) connection.textContent = '即時連線中';
      render(snapshot);
      updateButton();
    }, error => {
      readable = false;
      connection.textContent = '讀取失敗';
      empty('暫時無法讀取留言，請確認 Firebase 設定與規則。');
      console.warn('星序留言讀取失敗',error);
      updateButton();
    });
  } catch (error) {
    connection.textContent = '連線失敗';
    empty('目前無法連接留言板，請稍後重新整理。');
    console.warn('星序 Firebase 初始化失敗',error);
  }
}
start();
