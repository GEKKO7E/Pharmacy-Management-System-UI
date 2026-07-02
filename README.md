<div align="center">

# 💊 Pharmacy Management System

### 🏥 Sistem Manajemen Apotek Modern

Aplikasi **Pharmacy Management System** yang dirancang untuk membantu proses pengelolaan apotek, mulai dari manajemen obat, pasien, dokter, resep, transaksi, hingga pengelolaan stok secara efisien.

---

![GitHub repo size](https://img.shields.io/github/repo-size/USERNAME/REPOSITORY?style=for-the-badge)
![GitHub last commit](https://img.shields.io/github/last-commit/USERNAME/REPOSITORY?style=for-the-badge)
![GitHub stars](https://img.shields.io/github/stars/USERNAME/REPOSITORY?style=for-the-badge)

![Oracle](https://img.shields.io/badge/Oracle-Database-red?style=for-the-badge&logo=oracle)
![SQL](https://img.shields.io/badge/SQL-Normalization-blue?style=for-the-badge&logo=mysql)
![Figma](https://img.shields.io/badge/Figma-UI%2FUX-F24E1E?style=for-the-badge&logo=figma)
![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)

</div>

---

# 📖 Tentang Project

Proyek ini merupakan implementasi **Sistem Manajemen Apotek** yang dibuat sebagai tugas mata kuliah **Basis Data**.

Sistem ini menerapkan proses **normalisasi database hingga Third Normal Form (3NF)** untuk meminimalkan redundansi data serta meningkatkan integritas database.

Selain itu, proyek juga dilengkapi dengan **desain antarmuka (UI/UX)** menggunakan **Figma** yang mengikuti struktur database hasil normalisasi.

---

# ✨ Fitur Utama

✅ Login Admin

✅ Dashboard

✅ Kelola Data Obat

✅ Kelola Kategori Obat

✅ Kelola Pasien

✅ Kelola Dokter

✅ Kelola Resep Dokter

✅ Transaksi Penjualan

✅ Manajemen Stok

✅ Laporan Penjualan

✅ Monitoring Stok Menipis

✅ Search & Filter

---

# 🖥️ Preview

> Tambahkan hasil screenshot desain Figma di sini.

| Login | Dashboard |
|--------|-----------|
| 📷 | 📷 |

| Kelola Obat | Kelola Stok |
|--------------|--------------|
| 📷 | 📷 |

| Transaksi | Laporan |
|------------|----------|
| 📷 | 📷 |

---

# 🗂️ Struktur Project

```text
📦 Pharmacy-Management-System
│
├── 📁 Database
│   ├── 📄 UNF
│   ├── 📄 1NF
│   ├── 📄 2NF
│   ├── 📄 3NF
│   ├── 📄 ERD
│   ├── 📄 CDM
│   ├── 📄 PDM
│   └── 📄 SQL
│
├── 📁 UI Design
│   ├── 🔐 Login
│   ├── 📊 Dashboard
│   ├── 💊 Medicine
│   ├── 📦 Stock
│   ├── 👨‍⚕️ Doctor
│   ├── 🧑 Patient
│   ├── 📝 Prescription
│   ├── 🛒 Transaction
│   └── 📈 Report
│
└── 📄 README.md
```

---

# 🗄️ Database Normalization

Database dirancang menggunakan proses normalisasi hingga **Third Normal Form (3NF)**.

| Tahap | Deskripsi |
|-------|-----------|
| 🔴 UNF | Data masih bercampur dan terdapat repeating group |
| 🟡 1NF | Menghilangkan repeating group dan memastikan setiap atribut bernilai atomik |
| 🟢 2NF | Menghilangkan partial dependency dengan memisahkan data ke tabel yang sesuai |
| 🔵 3NF | Menghilangkan transitive dependency sehingga struktur database menjadi lebih efisien |

---

# 🗃️ Entitas Database

- 💊 Medicine
- 📂 Medicine Category
- 👨‍⚕️ Doctor
- 🧑 Patient
- 👩‍🔬 Pharmacist
- 📝 Prescription
- 📋 Prescription Item
- 🛒 Sales Transaction
- 📦 Transaction Detail
- 💵 Cash Payment
- 💳 Card Payment
- 💊 Tablet
- 🧴 Liquid

---

# 🚀 Alur Sistem

```text
🔐 Login
      │
      ▼
📊 Dashboard
      │
      ├── 💊 Kelola Obat
      ├── 📂 Kelola Kategori
      ├── 👨‍⚕️ Kelola Dokter
      ├── 🧑 Kelola Pasien
      ├── 📝 Resep
      ├── 🛒 Transaksi
      ├── 📦 Manajemen Stok
      └── 📈 Laporan
```

---

# 🛠️ Tools

| Software | Keterangan |
|-----------|------------|
| 🎨 Figma | UI/UX Design |
| 🗄️ Oracle SQL Developer | Database |
| 📊 Oracle SQL Data Modeler | CDM & PDM |
| 📑 Microsoft Excel | Dataset |
| 💻 Visual Studio Code | Code Editor |
| 🌐 GitHub | Version Control |

---

# 📚 Konsep yang Digunakan

- ✅ Database Normalization
- ✅ Primary Key
- ✅ Foreign Key
- ✅ One-to-Many Relationship
- ✅ Entity Relationship Diagram (ERD)
- ✅ Conceptual Data Model (CDM)
- ✅ Physical Data Model (PDM)
- ✅ Data Integrity
- ✅ CRUD Concept

---

# 🎯 Tujuan Project

- 📌 Menerapkan konsep normalisasi database hingga 3NF.
- 📌 Merancang struktur database yang efisien.
- 📌 Mengurangi redundansi data.
- 📌 Mendesain antarmuka sistem yang modern dan mudah digunakan.
- 📌 Menghubungkan desain UI dengan struktur database.

---

# 👨‍💻 Developer

**Nama :** Danishwara

---

<div align="center">

### ⭐ Jangan lupa beri Star apabila repository ini bermanfaat ⭐

Made with ❤️ by **Gekko S**

</div>
