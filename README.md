#
## Nama Mahasiswa

**Muti'ah Mawaddah**
## Program Studi

Teknik Informatika

---
## Judul Project
**Sistem Informasi Inventaris Barang Berbasis Web**

---

## Deskripsi Singkat Project

Sistem Informasi Inventaris Barang Berbasis Web merupakan aplikasi yang digunakan untuk membantu proses pengelolaan data inventaris secara terstruktur, efektif, dan mudah diakses.

Aplikasi ini dibangun menggunakan **Node.js**, **Express.js**, **Handlebars (HBS)**, **SQLite (better-sqlite3)**, dan menerapkan pola **MVC (Model View Controller)**.

Sistem menyediakan fitur autentikasi login, dashboard, pengelolaan kategori barang, pengelolaan data barang, serta pencatatan transaksi barang masuk dan barang keluar sehingga proses inventaris dapat dilakukan secara lebih cepat, rapi, dan terdokumentasi.

---

## Fitur Sistem

- Login Admin
- Logout
- Forgot Password
- Reset Password melalui Email
- Dashboard
- CRUD Data Kategori
- CRUD Data Barang
- Riwayat Transaksi Barang
- Session Login
- Password terenkripsi menggunakan Bcrypt

---

## Teknologi yang Digunakan

- Node.js
- Express.js
- Express Handlebars (HBS)
- SQLite (better-sqlite3)
- Bootstrap 5
- Express Session
- Bcrypt
- Nodemailer
- Dotenv

---

## Struktur Database

Database menggunakan SQLite dan terdiri dari empat tabel utama.

### 1. users

Menyimpan data akun admin yang dapat mengakses sistem.

Field:

- id
- nama
- email
- password
- reset_token
- reset_token_expired
- dibuat_pada
- diperbarui_pada

---

### 2. categories

Menyimpan data kategori barang.

Field:

- id
- category_name
- description
- user_id

---

### 3. items

Menyimpan seluruh data inventaris barang.

Field:

- id
- item_code
- item_name
- stock
- item_condition
- location
- entry_date
- category_id
- user_id

---

### 4. transactions

Menyimpan seluruh riwayat transaksi barang.

Field:

- id
- item_id
- user_id
- transaction_type
- quantity
- transaction_date
- description

---

## Relasi Database

- Satu user dapat mengelola banyak barang.
- Satu kategori memiliki banyak barang.
- Satu barang dapat memiliki banyak transaksi.
- Satu user dapat melakukan banyak transaksi.

---

## Fitur Sistem

- Login Admin
- Logout
- Dashboard
- CRUD Data Kategori
- CRUD Data Barang
- Riwayat Transaksi Barang
- Session Login
- Password terenkripsi menggunakan Bcrypt
- Forgot Password (dalam pengembangan)

---

## Fitur CRUD

### Kategori

- Tambah kategori
- Lihat kategori
- Edit kategori
- Hapus kategori

### Barang

- Tambah barang
- Lihat barang
- Edit barang
- Hapus barang

### Transaksi

- Melihat riwayat transaksi barang masuk dan barang keluar.

---

## Akun Login Seeder

Email:

```
admin@gmail.com
```

Password

```
123456
```

---

## Cara Menjalankan Project

Install dependency

```bash
npm install
```

Membuat database

```bash
npm run db:init
```

Mengisi data awal

```bash
npm run db:seed
```

Menjalankan aplikasi

```bash
npm run dev
```

Buka browser

```
http://localhost:3000
```

---

## Struktur Project

```
config/
controllers/
database/
middlewares/
models/
routes/
views/
.env
index.js
package.json
README.md
```

---

## Pola Arsitektur

Project ini menggunakan pola **MVC (Model View Controller)**.

- Model bertugas mengelola data database.
- View bertugas menampilkan halaman kepada pengguna.
- Controller bertugas menghubungkan Model dengan View.

---
