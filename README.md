# Snake Rush — Game Ular Siap Deploy

Website game ular berbasis HTML, CSS, dan JavaScript murni. Tidak membutuhkan framework, database, atau proses build.

## Fitur

- Gameplay snake klasik
- Score dan high score tersimpan di browser
- Pilihan level: Easy, Normal, Hard
- Kontrol keyboard: Arrow / WASD
- Kontrol tombol untuk mobile
- Pause dan restart
- Tema dark/light
- Responsive untuk desktop dan smartphone
- Siap deploy ke Netlify, Vercel, GitHub Pages, atau hosting statis biasa

## Struktur File

```txt
snake-game-deploy/
├── index.html
├── style.css
├── script.js
├── README.md
├── netlify.toml
└── vercel.json
```

## Cara Menjalankan Lokal

Cukup buka file `index.html` di browser.

Atau jalankan local server:

```bash
python -m http.server 8000
```

Lalu buka:

```txt
http://localhost:8000
```

## Deploy ke Netlify

1. Login ke Netlify.
2. Pilih **Add new site**.
3. Upload folder project ini atau file ZIP.
4. Tidak perlu build command.
5. Publish directory: `.`

## Deploy ke Vercel

1. Login ke Vercel.
2. Import/upload folder project ini.
3. Framework preset: **Other**.
4. Tidak perlu build command.
5. Output directory: `.`

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload semua file ke repository.
3. Buka **Settings > Pages**.
4. Source: `Deploy from a branch`.
5. Branch: `main`, folder: `/root`.
6. Simpan, lalu tunggu link GitHub Pages aktif.
