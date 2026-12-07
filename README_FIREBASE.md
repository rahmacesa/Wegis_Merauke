# Perbaikan Login WebGIS Merauke (Firebase)

## Penyebab login malah mengunduh file
Kode lama adalah **PHP + MySQL** (`login.php`, `koneksi.php`, dst). Firebase Hosting / Live Server /
GitHub Pages hanya menyajikan file statis dan **tidak menjalankan PHP**, sehingga browser
menganggap `login.php` sebagai file biasa lalu mengunduhnya. Di kode lama juga tidak ada
kode Firebase sama sekali. Solusinya: login, data distrik, dan laporan dipindah ke
**Firebase Authentication + Cloud Firestore**.

## File yang diganti
| Lama (PHP)                   | Baru                 |
|------------------------------|----------------------|
| login.php, logout.php        | login.html (+ tombol logout) |
| admin.php                    | admin.html           |
| laporan.php                  | laporan.html         |
| api_distrik.php, koneksi.php | firebase-config.js + Firestore |
| index.html                   | index.html (versi baru) |

Tambahan: `firestore.rules`, `firebase.json`. File `.php` dan `.sql` boleh dihapus.

## Langkah setup
1. **Firebase Console -> Project settings -> Your apps -> Web app** -> salin config,
   tempel ke `firebase-config.js`.
2. **Authentication -> Sign-in method** -> aktifkan **Email/Password**.
3. **Authentication -> Users -> Add user** -> buat akun admin (email + password). Salin **User UID**-nya.
4. **Firestore Database -> Create database**, lalu buat koleksi `users`:
   - Document ID = UID admin tadi
   - Field: `role` (string) = `admin`
   (Akun lain tanpa dokumen ini otomatis berperan sebagai masyarakat.)
5. Tab **Rules** di Firestore -> tempel isi `firestore.rules` -> Publish.
6. Salin semua file ke folder proyek (gabung dengan folder `layers`, `resources`, `styles`, `webfonts`, `images`).
7. Deploy: `firebase deploy` (atau jalankan lokal: `firebase serve` / VS Code Live Server).
   Modul JS **tidak jalan jika dibuka langsung via file://**, harus lewat http(s).
8. Login sebagai admin -> buka Dashboard -> klik **Impor 22 Distrik Awal** (sekali saja).
