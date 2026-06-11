# Campus Lost & Found — Front-End (Static)

Versi **statis (HTML/CSS/JS)** dari tampilan aplikasi Lost & Found, dibuat untuk
di-deploy ke **Vercel**. Ini hanya front-end: tampilannya identik dengan aplikasi
PHP, tetapi tombol yang menyimpan data (login, kirim laporan, klaim, dll) hanya
simulasi visual — tidak terhubung database.

## Halaman

| File | Isi |
|---|---|
| `index.html` | Halaman **Login** (halaman utama yang muncul saat URL dibuka) |
| `register.html` | Halaman daftar akun |
| `dashboard.html` | Daftar barang: statistik, cari/filter, grid, modal "Laporkan Barang" |
| `detail.html` | Detail barang + form klaim |
| `profile.html` | 3 tab: Postingan Saya, Klaim Saya, Klaim Masuk (dengan tombol verifikasi) |
| `edit.html` | Form edit laporan |

Alur klik: `index.html` (login) → tombol **Masuk** → `dashboard.html` → klik kartu
→ `detail.html`; menu **Profil Saya** → `profile.html`; tombol **Keluar** → kembali
ke login.

## Cara deploy ke Vercel (lewat GitHub)

1. **Unggah folder ini ke GitHub.**
   - Buat repository baru di GitHub (mis. `lostfound-frontend`).
   - Upload semua isi folder ini ke repo (drag-and-drop di web GitHub juga bisa).
     Pastikan `index.html` berada di **root** repo, bukan di dalam subfolder.

2. **Hubungkan ke Vercel.**
   - Buka https://vercel.com → login (bisa pakai akun GitHub).
   - Klik **Add New… → Project**, lalu **Import** repository tadi.

3. **Biarkan pengaturan default.**
   - Framework Preset: **Other** (otomatis terdeteksi).
   - Build Command & Output Directory: **kosongkan / biarkan default**.
     (Ini situs statis, tidak perlu build.)
   - Klik **Deploy**.

4. Tunggu beberapa detik → muncul URL `https://namaproyek.vercel.app`. Selesai.
   Setiap kali kamu push perubahan ke GitHub, Vercel otomatis deploy ulang.

> Tidak perlu file konfigurasi tambahan. Tidak perlu database. Cukup file statis.

## Catatan saat presentasi

- **Front-end** ini live di Vercel (online, bisa diakses dari mana saja).
- **Aplikasi fungsional** (PHP + MySQL: login asli, simpan data, sistem klaim &
  verifikasi) tetap didemokan dari **XAMPP** di laptop. Dua hal ini saling
  melengkapi: Vercel menampilkan tampilan, XAMPP menampilkan fungsinya.
