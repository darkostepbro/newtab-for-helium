# Newtab for Helium - Design Direction

- **Application Name**: Newtab for Helium
- **Author**: Darkostepbro
- **Description**: Lightweight minimalist new tab page for Helium Browser. Free to use for community and helium users
- **Dial**: ENERGY 2 / RHYTHM 1 / MOTION 2

## Explicit Owner Overrides (R-37)

- **R-10 Override (Full Glass Theme & Cascading Context Menu)**: Pemilik produk secara eksplisit meminta tema **Glass** memburamkan seluruh elemen termasuk floating bookmark navbar, search form, ubin website, modal, sidebar pengaturan, serta menu klik kanan utama beserta *cascading submenu* mesin pencari di samping kanannya.
- **R-19 & R-39 Motion Control Override (Search Border & Startup Choreography)**: Pemilik produk secara eksplisit meminta penghapusan ikon jeda di dalam kolom pencarian dan pemindahan kontrol animasi sepenuhnya ke menu Pengaturan, tetap menghormati `prefers-reduced-motion: reduce`.

## Identity & Purpose Decisions (R-31)

- **General Bilingual Toggle (ID | EN)**: Ditempatkan paling atas pada menu Pengaturan agar pengguna komunitas Helium dapat beralih antara Bahasa Indonesia dan Bahasa Inggris secara instan.
- **Delayed Auto-Hover Tooltip (0.55s)**: Ketika pratinjau nama situs disembunyikan, penunjuk kursor yang tertahan selama `0.55s` menampilkan label kaca mengambang di bawah ikon tanpa menggeser tata letak baris ikon.
- **Cascading Glass Context Menu & Submenu**: Memperbaiki ruang vertikal teks `Cut / Copy / Paste` agar huruf berekor bawah tidak terpotong, serta memisahkan `#context-submenu` sebagai saudara langsung di `<body>` di sisi kanan menu utama agar efek `backdrop-filter` kaca tetap bekerja penuh.
- **Dedicated Product App Icons**: Menyediakan vektor spesifik produk untuk layanan subdomain seperti Gmail, Google Drive, Docs, Sheets, Slides, Calendar, Meet, dan Maps agar tidak tertimpa logo generik halaman login Google.
- **Helium Database & Portable JSON Backup**: Menyimpan seluruh konfigurasi, pintasan, bookmark, mesin pencari kustom, dan latar unggahan ke dalam `IndexedDB` (`helium_newtab_db`), dilengkapi fitur Export/Import `.helium.json` yang membuka direktori `Documents` secara bawaan melalui File System Access API.
- **Tab Favicon Identity**: Memakai vektor *star-of-life* putih (`#ffffff`) di atas bidang biru elektrik (`#2e51ff`) bersudut membulat lembut.
