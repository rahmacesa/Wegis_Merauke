// =====================================================================
// KONFIGURASI FIREBASE
// Ganti nilai di bawah dengan milik proyek Anda:
// Firebase Console -> Project settings (ikon gerigi) -> General
// -> "Your apps" -> Web app -> SDK setup and configuration -> Config
// =====================================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBb1tU4LGEx1qNANBkIRzYAuGlZhka8BTI",
  authDomain: "webgis-merauke-fbd7c.firebaseapp.com",
  projectId: "webgis-merauke-fbd7c",
  storageBucket: "webgis-merauke-fbd7c.firebasestorage.app",
  messagingSenderId: "820552537593",
  appId: "1:820552537593:web:2b783369a72e4bd2011928",
  measurementId: "G-MSCJV34FEN",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Role disimpan di Firestore: koleksi "users", dokumen = UID pengguna, field "role".
// Jika dokumen tidak ada, pengguna dianggap "masyarakat".
export async function getRole(user) {
  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    return snap.exists() ? snap.data().role || "masyarakat" : "masyarakat";
  } catch (e) {
    console.error("Gagal membaca role:", e);
    return "masyarakat";
  }
}
