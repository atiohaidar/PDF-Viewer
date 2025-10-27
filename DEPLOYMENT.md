# 🚀 Deployment Guide - GitHub Pages

## 📋 Langkah-langkah Deploy ke GitHub Pages

### 1. **Setup Repository di GitHub**

1. Buat repository baru di GitHub dengan nama `PDF-Viewer`
2. Push semua file project ke repository tersebut:

```bash
git init
git add .
git commit -m "Initial commit: React PDF Viewer Comparison"
git branch -M main
git remote add origin https://github.com/USERNAME/PDF-Viewer.git
git push -u origin main
```

### 2. **Update Homepage URL**

Ganti `username` di `package.json` dengan username GitHub Anda:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/PDF-Viewer"
}
```

### 3. **Enable GitHub Pages**

1. Buka repository di GitHub
2. Go to **Settings** → **Pages**
3. Pilih **Source**: GitHub Actions
4. Workflow akan otomatis terdeteksi

### 4. **Automatic Deployment**

Setiap kali Anda push ke branch `main`, GitHub Actions akan:

1. ✅ Install dependencies (`npm ci`)
2. ✅ Build project (`npm run build`)
3. ✅ Deploy ke GitHub Pages
4. ✅ URL akan tersedia di: `https://YOUR_USERNAME.github.io/PDF-Viewer`

### 5. **Manual Deployment (Alternative)**

Jika ingin deploy manual:

```bash
npm install
npm run deploy
```

## 🔧 Configuration Files

### `.github/workflows/deploy.yml`
- Workflow untuk automatic deployment
- Trigger pada push ke main branch
- Build dan deploy ke GitHub Pages

### `package.json`
- Homepage URL untuk GitHub Pages
- Deploy scripts
- Dependencies untuk gh-pages

## 🌐 URL Structure

Setelah deployment berhasil, aplikasi akan tersedia di:

```
https://YOUR_USERNAME.github.io/PDF-Viewer/
```

**Contoh:**
- Username: `johndoe`
- Repository: `PDF-Viewer`
- URL: `https://johndoe.github.io/PDF-Viewer/`

## 📁 File Structure untuk Deployment

```
PDF-Viewer/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── public/
│   ├── index.html
│   └── 25.04.6801_bab1.pdf    # PDF file
├── src/
│   ├── components/
│   ├── data/
│   └── ...
├── package.json                # Homepage URL + deploy scripts
└── README.md
```

## ⚠️ Important Notes

1. **PDF File**: File `25.04.6801_bab1.pdf` harus ada di folder `public/`
2. **Base URL**: Aplikasi akan berjalan di subdirectory `/PDF-Viewer`
3. **HTTPS**: GitHub Pages menggunakan HTTPS secara default
4. **Build Time**: First deployment bisa memakan waktu 5-10 menit

## 🐛 Troubleshooting

### Build Failed - Lock File Issues
Jika mendapat error `npm ci` lock file tidak sinkron:

```bash
# Hapus lock file dan node_modules
rm package-lock.json
rm -rf node_modules

# Install ulang dependencies
npm install

# Commit lock file yang baru
git add package-lock.json
git commit -m "Update package-lock.json"
git push
```

### Build Failed - General
```bash
# Check dependencies
npm install

# Test build locally
npm run build

# Check for errors in console
```

### 404 Error
- Pastikan repository name sama dengan yang di `package.json`
- Check GitHub Pages settings di repository

### PDF Not Loading
- Pastikan file PDF ada di folder `public/`
- Check browser console untuk CORS errors

## 🎉 Success!

Setelah deployment berhasil, Anda akan memiliki:

- ✅ Live demo aplikasi di GitHub Pages
- ✅ Automatic deployment pada setiap push
- ✅ Professional portfolio piece
- ✅ Shareable URL untuk demo

**Example Live URL:**
`https://yourusername.github.io/PDF-Viewer/`
