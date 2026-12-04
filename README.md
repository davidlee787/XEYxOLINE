# XEYxOLINE

Website statis satu halaman dengan latar belakang gradasi biru, pola garis geometris, dan aksen garis putus-putus.

## Struktur proyek

```text
XEYxOLINE/
├── index.html      # Halaman utama
├── 404.html        # Halaman tidak ditemukan
├── _headers        # Header keamanan dan cache Cloudflare Pages
├── .gitignore
└── README.md
```

## Deploy ke Cloudflare Pages

Proyek ini menggunakan HTML dan CSS statis tanpa framework atau proses build.

1. Buka Cloudflare Dashboard.
2. Masuk ke **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Hubungkan akun GitHub dan pilih repository **davidlee787/XEYxOLINE**.
4. Atur konfigurasi:
   - **Production branch:** pilih branch utama yang ditampilkan GitHub.
   - **Framework preset:** None.
   - **Build command:** kosongkan / None.
   - **Build output directory:** `.` (root repository).
5. Klik **Save and Deploy**.

## Pengembangan lokal

Buka `index.html` di browser, atau jalankan `python -m http.server 8000` dari direktori proyek lalu buka `http://localhost:8000`.

## Catatan

- Tidak memerlukan `package.json`, Node.js, dependency, atau environment variable.
- Push ke branch produksi akan memicu deployment baru jika integrasi Git aktif.
- Cloudflare Pages membaca `_headers` dan `404.html` dari direktori output.
