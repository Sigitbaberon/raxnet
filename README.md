
<div align="center">
  <img src="https://raw.githubusercontent.com/user-attachments/assets/1211504a-5f05-4f36-9b55-6df3b302c0c7" alt="Raxnet Logo" width="150">
  <h1 align="center">Raxnet - Secure Connection Management</h1>
  <p align="center">
    Platform modern untuk mengelola koneksi aman Anda (Vmess, Vless, Trojan) dengan antarmuka yang bersih, cepat, dan profesional. Dibangun dengan arsitektur terintegrasi untuk deployment satu-klik di Cloudflare.
  </p>
</div>

---

## ✨ Fitur Utama

- **Deployment Satu-Langkah:** Seluruh aplikasi (frontend dan backend) di-deploy bersamaan dengan satu `git push` ke Cloudflare Pages.
- **Otentikasi Aman:** Halaman login dan registrasi yang modern dan aman.
- **Dasbor Intuitif:** Pantau statistik penggunaan dan kelola semua konfigurasi Anda dari satu tempat.
- **Manajemen Konfigurasi:** Tambah, lihat, salin, dan hapus konfigurasi Vmess, Vless, dan Trojan dengan mudah.
- **Antarmuka Responsif:** Tampilan yang optimal di berbagai perangkat, dari desktop hingga mobile.
- **Backend Terintegrasi:** Logika API berjalan di Cloudflare Functions, terintegrasi mulus dengan antarmuka Pages.

## 🏛️ Arsitektur Aplikasi: Terintegrasi (Pages + Functions)

Aplikasi ini menggunakan pendekatan **Cloudflare Pages dengan Functions**. Ini menggabungkan kemudahan men-deploy file statis (frontend) dengan kekuatan komputasi serverless (backend) dalam **satu proyek dan satu alur kerja deployment**.

- **Frontend (UI):** Aplikasi React yang Anda lihat di browser (`index.html`, `pages/`, `components/`).
- **Backend (API):** Logika server yang ditempatkan di dalam folder khusus `/functions`.

Cloudflare secara otomatis mendeteksi folder `/functions` dan men-deploy-nya sebagai API yang dapat diakses oleh frontend Anda, tanpa konfigurasi tambahan.

```
┌───────────┐      ┌────────────────────────────────────────────────────────────┐
│ Pengguna  │ ───> │ Cloudflare Pages (https://raxnet.pages.dev)                │
│           │      │ ┌──────────────────┐      ┌────────────────────────────┐ │
└───────────┘      │ │ Frontend (React) │ ───> │ Backend API (/functions)   │ │
                   │ │ Disajikan dari CDN │      │ Dijalankan sebagai Worker  │ │
                   │ └──────────────────┘      └────────────────────────────┘ │
                   └────────────────────────────────────────────────────────────┘
```

**Keuntungan terbesar:** Anda tidak perlu lagi mengelola dua proyek atau dua URL terpisah. Semuanya instan dan terpadu.

## 🛠️ Tumpukan Teknologi

- **Frontend:**
  - [**React 19**](https://react.dev/)
  - [**TypeScript**](https://www.typescriptlang.org/)
  - [**Tailwind CSS**](https://tailwindcss.com/)
- **Backend:**
  - [**Cloudflare Functions**](https://developers.cloudflare.com/pages/functions/)
- **Deployment:**
  - [**Cloudflare Pages**](https://pages.cloudflare.com/)
  - [**Git**](https://git-scm.com/) (untuk deployment otomatis)

## 🚀 Panduan Deployment Instan (Satu Langkah)

Lupakan `wrangler` dan konfigurasi manual yang rumit. Ikuti langkah-langkah sederhana ini.

**Prasyarat:**
- Akun Cloudflare.
- Akun GitHub atau GitLab.
- Proyek ini sudah di-push ke repositori Git Anda.

**Langkah-langkah Deployment:**

1.  **Buka Dasbor Cloudflare:**
    - Login ke akun Cloudflare Anda.
    - Di menu samping, pilih **Workers & Pages**.

2.  **Buat Aplikasi Pages Baru:**
    - Klik **Create application**.
    - Pilih tab **Pages**.
    - Klik **Connect to Git**.

3.  **Hubungkan Repositori Anda:**
    - Pilih repositori Git tempat Anda menyimpan kode Raxnet.
    - Klik **Begin setup**.

4.  **Konfigurasi Build (PENTING):**
    - **Project name:** Biarkan sesuai keinginan Anda (misalnya: `raxnet`).
    - **Production branch:** Pilih `main` atau branch utama Anda.
    - **Framework preset:** Pilih **None**. Aplikasi ini dirancang untuk berjalan tanpa langkah build.
    - **Root directory:** Biarkan `/` (default).

5.  **Deploy!**
    - Klik tombol **Save and Deploy**.

Itu saja! Cloudflare akan mengambil kode Anda, menyajikan file frontend, dan mengaktifkan API di folder `/functions` secara otomatis. Setelah beberapa saat, Anda akan mendapatkan satu URL publik (misalnya, `https://raxnet.pages.dev`) tempat aplikasi Anda sudah berjalan sepenuhnya.

### Pengembangan Lanjutan dengan Database D1

Saat ini, API menggunakan data sementara di dalam kode. Untuk membuatnya persisten, Anda dapat menghubungkan **Database D1**.

1.  Buat database D1 di dasbor Cloudflare Anda.
2.  Ikuti [panduan ini](https://developers.cloudflare.com/pages/functions/bindings/#d1-databases) untuk "mengikat" (bind) database D1 Anda ke Proyek Pages Anda melalui menu **Settings** -> **Functions** -> **D1 database bindings**.
3.  Setelah terikat, Anda dapat mengakses database di dalam kode `functions` Anda melalui `context.env.DB`.

---
Dibuat dengan ❤️ untuk koneksi yang aman, cepat, dan mudah di-deploy.
