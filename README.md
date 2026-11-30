# Content Plan 2027 – GKM (GitHub + Vercel + Apps Script)

Halaman web di-host di Vercel (dari GitHub). Penghubung ke Google Sheet memakai Apps Script, jadi tidak perlu Google Cloud atau service account.

Isi folder: `index.html` (halaman), `config.js` (alamat API), `Code.gs` (kode Apps Script).

## A. Pasang API di Apps Script
1. Buka Google Sheet › **Extensions › Apps Script**.
2. Hapus isi Code.gs, tempel isi `Code.gs` dari folder ini.
3. Ganti `TOKEN` di baris atas dengan teks acak panjang (minimal 20 karakter). Ini kunci masuk Anda. Simpan.
4. **Deploy › New deployment › Web app**
   - Execute as: **Me**
   - Who has access: **Anyone** (wajib, supaya bisa dipanggil dari Vercel. Data tetap terkunci oleh TOKEN)
5. Klik Deploy › Authorize access (peringatan "Google hasn't verified" normal: Advanced › Go to project › Allow).
6. Salin **Web app URL** (berakhiran `/exec`).

## B. Isi alamat API
Buka `config.js`, ganti `PASTE_WEB_APP_URL_DI_SINI` dengan URL tadi.

## C. GitHub lalu Vercel
1. Buat repository baru di GitHub, upload `index.html` dan `config.js`. **Jangan upload Code.gs** karena memuat token Anda.
2. Di vercel.com: Add New › Project › pilih repository › Framework Preset: **Other** › Deploy.
3. Buka alamat Vercel. Saat pertama dipakai halaman meminta **token**. Masukkan token dari langkah A3. Token disimpan di browser Anda.

## Tes
Buka tab **Video**, isi satu hari, klik **Simpan ke Sheet**, lalu cek barisnya di sheet.

## Setelah mengubah Code.gs
Deploy › Manage deployments › ikon pensil › Version: **New version** › Deploy. URL tetap sama.

## Catatan keamanan
- Siapa pun yang tahu URL Apps Script tetap tidak bisa membaca atau menulis tanpa token.
- Kalau token bocor, ganti `TOKEN` di Code.gs, buat New version, lalu masukkan token baru di browser.
- Script hanya mau menyentuh sheet Januari–Desember, Tracking Januari–Desember, dan Referensi.
- Baris 2 diasumsikan tanggal 1 di setiap sheet bulanan dan Tracking.
