// 星序共用 Firebase 設定：從 Firebase Console 的「專案設定 → 您的應用程式」複製 Web SDK config。
// 以下都是公開的 Web 設定值，不是管理員密碼；絕對不要放 service account 私密金鑰。
window.XINGXU_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAiuFrQ9bPNo9EfS9lBHdzyXfYwTe3TEhw',             // Web API 金鑰：匿名驗證需要使用。
  authDomain: 'seasons-of-the-sky.firebaseapp.com',         // 驗證網域，例如 project-id.firebaseapp.com。
  databaseURL: 'https://seasons-of-the-sky-default-rtdb.asia-southeast1.firebasedatabase.app',        // Realtime Database → 資料頁上方的實際網址。
  projectId: 'seasons-of-the-sky',          // Firebase 專案 ID。
  storageBucket: 'seasons-of-the-sky.firebasestorage.app',      // 依照 Web SDK config 填寫；本站目前不使用 Storage。
  messagingSenderId: '812638609947',  // 依照 Web SDK config 填寫。
  appId: '1:812638609947:web:56e6a5a41379e5548d8ebe'               // Web 應用程式的 ID。
};
// 原本的星點讀取程式與留言板共用同一份 databaseURL，不必分別設定。
window.XINGXU_FIREBASE_URL = window.XINGXU_FIREBASE_CONFIG.databaseURL;
