// 學生手機連線用的 Firebase 設定。
// 沒有設定也能玩（老師電腦投影的單機模式），只是學生不能用手機加入。
//
// 設定方法：把 Firebase 給你的那一段
//   const firebaseConfig = { ... };
// 整段貼在下面兩條線中間（只要這一段，不要貼 import 那幾行）。
// 貼好後，設定裡要看得到 databaseURL 這一行。
// ───────── 從這裡開始貼 ─────────
const firebaseConfig = {
  apiKey: "AIzaSyDW1srfG07kvp8CcnmDZIgtNGt8KFiEC64",
  authDomain: "project-2095688973271033772.firebaseapp.com",
  databaseURL: "https://project-2095688973271033772-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "project-2095688973271033772",
  storageBucket: "project-2095688973271033772.firebasestorage.app",
  messagingSenderId: "186378095831",
  appId: "1:186378095831:web:53c7c0df6dc1d65048f492",
  measurementId: "G-FR3XEH50YC"
};
// ───────── 貼到這裡為止 ─────────
window.FIREBASE_CONFIG = (typeof firebaseConfig !== 'undefined') ? firebaseConfig : null;
