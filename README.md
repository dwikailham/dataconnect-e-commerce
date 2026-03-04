# DataConnect - E-Commerce Data Package Management

DataConnect adalah aplikasi web full-stack untuk manajemen penjualan paket data internet. Aplikasi ini dirancang dengan antarmuka modern menggunakan Ant Design dan Framer Motion, serta backend yang efisien menggunakan Express dan JSON Server.

## 🚀 Fitur Utama

### 1. Autentikasi Multi-Role

- **Admin**: Memiliki akses penuh untuk mengelola pelanggan, paket data, dan melihat seluruh riwayat transaksi.
- **Customer**: Dapat melihat paket data yang tersedia, melakukan pembelian, dan melihat riwayat transaksi pribadi.

### 2. Dashboard Modern

- Ringkasan statistik (Total Transaksi, Pelanggan Aktif, Total Pengeluaran) dengan visualisasi yang menarik.
- Indikator tren performa bulanan.
- Akses cepat ke fitur-fitur utama.

### 3. Manajemen Pelanggan (Admin)

- Melihat daftar pelanggan terdaftar.
- Menambah, mengubah, dan menghapus data pelanggan.

### 4. Manajemen Paket Data

- **Admin**: Membuat, mengedit, dan menghapus paket data (Kuota, Masa Aktif, Harga).
- **Customer**: Antarmuka belanja paket data yang intuitif dengan kartu paket "premium".

### 5. Riwayat Transaksi

- Pencatatan otomatis setiap pembelian paket data.
- Filter otomatis berdasarkan role pengguna (Admin melihat semua, Customer melihat miliknya sendiri).

---

## 🛠️ Teknologi yang Digunakan

- **Frontend**: React 19, Vite, Ant Design (v5), Tailwind CSS, Motion (Framer Motion).
- **Backend**: Node.js, Express, JSON Server (Mock API).
- **Bahasa**: TypeScript.

---

## 📥 Instalasi

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di komputer Anda.

1.  **Clone atau Download Repository**

    ```bash
    git clone https://github.com/dwikailham/dataconnect-e-commerce.git
    cd dataconnect-e-commerce
    ```

2.  **Instal Dependensi**
    Gunakan npm untuk menginstal semua library yang dibutuhkan:
    ```bash
    npm install
    ```

---

## 🏃 Cara Menjalankan Aplikasi

Aplikasi ini menggunakan arsitektur Full-Stack terintegrasi. Cukup jalankan satu perintah untuk memulai backend dan frontend sekaligus:

```bash
npm run dev
```

Setelah dijalankan:

- Aplikasi dapat diakses di: `http://localhost:3000`
- API Backend berjalan di port yang sama (`/api/*`)
- Database (Mock) tersimpan di: `db.json`

---

## 🔑 Akun Demo

Anda dapat mencoba aplikasi menggunakan akun berikut:

| Role         | Username    | Password   |
| :----------- | :---------- | :--------- |
| **Admin**    | `admin`     | `admin123` |
| **Customer** | `customer1` | `password` |

---

## 📁 Struktur Proyek

- `src/pages/`: Berisi komponen halaman utama (Dashboard, Login, dll).
- `src/components/`: Komponen UI yang dapat digunakan kembali.
- `src/App.tsx`: Entry point frontend dan manajemen routing/layout.
- `server.ts`: Server Express yang mengintegrasikan Vite dan JSON Server.
- `db.json`: File database lokal untuk menyimpan data user, paket, dan transaksi.
