# Content Plan 2027 – GKM (versi Apps Script)

Halaman dan penghubung ke sheet ada di satu tempat: Google Apps Script. Tidak perlu GitHub, Vercel, atau Google Cloud.

## Pasang (sekitar 5 menit)
1. Buka Google Sheet Anda › menu **Extensions › Apps Script**.
2. Di file **Code.gs**, hapus isinya lalu tempel seluruh isi `Code.gs` dari folder ini.
3. Klik tanda **+** di samping Files › **HTML**. Beri nama persis **index** (tanpa .html), lalu tempel seluruh isi `index.html`.
4. Klik **Deploy › New deployment** › ikon roda gigi › **Web app**.
   - Execute as: **Me**
   - Who has access: **Only myself**
5. Klik **Deploy**, lalu **Authorize access**. Kalau muncul peringatan "Google hasn't verified this app", pilih **Advanced › Go to (nama project)** lalu Allow. Ini normal karena skripnya milik Anda sendiri.
6. Salin **Web app URL** (berakhiran `/exec`), buka di browser, lalu buka tab **Video**, isi satu hari lalu klik **Simpan ke Sheet**. Kalau barisnya muncul di sheet, berarti sudah tersambung.

Di HP, buka URL yang sama lalu pilih "Add to Home Screen" supaya seperti aplikasi.

## Setelah mengubah kode
Deploy › **Manage deployments** › ikon pensil › Version: **New version** › Deploy. URL tetap sama.

## Untuk presentasi
Buka URL di browser Anda sendiri dan share layar. Kalau orang lain perlu membukanya langsung, ubah "Who has access" menjadi Anyone with Google account. Jangan pilih "Anyone": siapa pun yang memegang link bisa mengubah sheet Anda.

## Catatan
- Referensi disimpan di sheet **Referensi** (dibuat otomatis). Referensi lama di versi artifact tidak ikut terbawa.
- Video embed sudah tidak ada, referensi hanya menampilkan judul, link, dan catatan.
- Script hanya mau membaca atau menulis sheet Januari–Desember, Tracking Januari–Desember, dan Referensi.
- Baris 2 diasumsikan tanggal 1 di setiap sheet bulanan dan Tracking.
