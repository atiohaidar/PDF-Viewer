# React PDF Viewer Comparison

Web aplikasi React.js yang mengimplementasikan semua paket PDF viewer dan editor berdasarkan dokumentasi `sumber.md`, dengan menggunakan file `25.04.6801_bab1.pdf` sebagai contoh.

## 🚀 Fitur Utama

Aplikasi ini mengimplementasikan 5 kategori utama dari bawah ke atas (E → A):

### E. Library Frontend Pendukung
- **html2canvas**: Screenshot dan export anotasi sebagai gambar
- **FileSaver.js**: Download file hasil edit ke perangkat pengguna  
- **pdfjs-dist**: Core PDF.js library untuk manipulasi halaman

### D. Server-side PDF Processing
- **pdf-lib**: Manipulasi dan modifikasi PDF yang sudah ada
- **jsPDF**: Generate PDF baru dengan teks, tabel, dan gambar
- **PDFKit**: Demo simulasi server-side report generation
- Info tentang Ghostscript, Poppler, dan tools CLI lainnya

### C. Menampilkan + Mengedit Isi PDF
- **PDFLib.js Demo**: Form filling dan tanda tangan digital
- **jsPDF Demo**: Generator invoice dan laporan
- **Commercial Solutions Preview**: Simulasi interface PDF.js Express & PSPDFKit
- Info solusi komersial: PDFTron, PDF.js Express, PSPDFKit

### B. Menampilkan + Anotasi Sederhana  
- **Fabric.js + PDF.js**: Canvas interaktif untuk menggambar, highlight, dan anotasi
- **pdf-annotate.js**: Demo simulasi highlight, comment, dan mark dengan preview
- Tools: pen, rectangle, circle, text, highlight, signature
- Export anotasi sebagai JSON atau gambar

### A. Hanya Menampilkan PDF (Viewer)
- **HTML iframe & embed**: Viewer bawaan browser dengan demo langsung
- **Google Docs Viewer**: Demo dengan file publik real-time
- **React-PDF**: Wrapper PDF.js untuk React dengan kontrol navigasi
- **Mozilla PDF.js Native**: Implementasi langsung dengan canvas
- **PDFObject**: Simulasi dengan fallback detection

## 📦 Instalasi

1. **Clone atau download project ini**
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Pastikan file PDF tersedia:**
   - File `25.04.6801_bab1.pdf` harus ada di folder `public/`
   - Atau ganti path di komponen sesuai lokasi file PDF Anda

4. **Jalankan development server:**
   ```bash
   npm start
   ```

5. **Buka browser di http://localhost:3000**

## 🚀 Deployment ke GitHub Pages

Aplikasi ini sudah dikonfigurasi untuk automatic deployment ke GitHub Pages:

1. **Push ke GitHub**: Setiap push ke branch `main` akan trigger deployment
2. **GitHub Actions**: Workflow otomatis build dan deploy
3. **Live URL**: `https://YOUR_USERNAME.github.io/PDF-Viewer/`

**Quick Deploy:**
```bash
# Ganti YOUR_USERNAME dengan username GitHub Anda di package.json
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

📖 **Panduan lengkap**: Lihat [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🛠️ Dependencies

### Core React
- `react` ^18.2.0
- `react-dom` ^18.2.0  
- `react-scripts` 5.0.1

### PDF Libraries
- `@react-pdf-viewer/core` ^3.12.0
- `@react-pdf-viewer/default-layout` ^3.12.0
- `pdfjs-dist` ^3.11.174
- `react-pdf` ^7.5.1
- `pdf-lib` ^1.17.1
- `jspdf` ^2.5.1

### Annotation & Canvas
- `fabric` ^5.3.0
- `html2canvas` ^1.4.1
- `file-saver` ^2.0.5

### UI & Styling
- `tailwindcss` ^3.3.0
- `lucide-react` ^0.292.0

## 📁 Struktur Project

```
src/
├── components/
│   ├── A_ViewerPDF.js          # Viewer-only implementations
│   ├── B_AnnotationPDF.js      # Annotation tools with Fabric.js
│   ├── C_EditPDF.js            # PDF editing demos
│   ├── D_ServerSidePDF.js      # Server-side processing demos
│   └── E_LibraryPendukung.js   # Supporting libraries demos
├── App.js                      # Main app with navigation
├── index.js                    # React entry point
└── index.css                   # Tailwind CSS imports

public/
└── 25.04.6801_bab1.pdf  # Sample PDF file
```

## 🎯 Cara Penggunaan

1. **Navigasi Sidebar**: Klik kategori di sidebar kiri untuk melihat implementasi
2. **Demo Interaktif**: Setiap kategori memiliki demo yang bisa dicoba langsung
3. **Download Results**: Banyak demo menghasilkan file yang bisa didownload
4. **Responsive**: Aplikasi responsive dan bisa digunakan di mobile

### Contoh Penggunaan per Kategori:

**A. Viewer PDF:**
- Bandingkan iframe vs React-PDF vs PDF.js native
- Navigasi halaman dan zoom
- Lihat perbedaan kontrol dan performa

**B. Anotasi:**
- Gunakan tools pen, rectangle, circle, text
- Pilih warna untuk anotasi
- Export hasil anotasi sebagai gambar atau JSON

**C. Edit PDF:**
- Generate PDF dengan form yang sudah diisi
- Buat invoice dengan jsPDF
- Lihat contoh tanda tangan digital

**D. Server Processing:**
- Generate PDF dengan pdf-lib (form, watermark, metadata)
- Buat laporan dengan jsPDF (tabel, chart, styling)

**E. Library Pendukung:**
- Screenshot area tertentu dengan html2canvas
- Download file dengan FileSaver.js
- Pelajari info tentang pdfjs-dist

## 🔧 Kustomisasi

### Mengganti File PDF
Ganti path di komponen-komponen:
```javascript
const [pdfFile] = useState('/your-pdf-file.pdf');
```

### Menambah Library Baru
1. Install via npm: `npm install library-name`
2. Import di komponen yang sesuai
3. Tambahkan demo dan dokumentasi

### Styling
- Edit `tailwind.config.js` untuk tema kustom
- Modifikasi classes di komponen untuk styling berbeda

## 📚 Referensi

Implementasi berdasarkan dokumentasi `sumber.md` yang mencakup:
- Viewer sederhana (iframe, Google Docs)
- Library open-source (PDF.js, React-PDF, Fabric.js)
- Solusi komersial (PDFTron, PSPDFKit)
- Tools server-side (PDFKit, Ghostscript, Poppler)
- Library pendukung (html2canvas, FileSaver.js)

## 🚨 Catatan Penting

1. **CORS**: Beberapa fitur memerlukan server yang mendukung CORS
2. **File Size**: PDF besar mungkin memerlukan waktu loading lebih lama
3. **Browser Support**: Fitur canvas dan PDF.js memerlukan browser modern
4. **Production**: Untuk production, pertimbangkan lazy loading dan code splitting

## 📄 License

MIT License - bebas digunakan untuk pembelajaran dan pengembangan.

---

**Dibuat dengan ❤️ menggunakan React.js dan berbagai library PDF terbaik**
