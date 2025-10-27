A. Hanya Menampilkan PDF (Viewer)

HTML <iframe> atau <embed>

Menampilkan PDF langsung di browser.

Contoh:

<iframe src="file.pdf" width="100%" height="600px"></iframe>


Google Docs Viewer

Menampilkan PDF melalui link publik.

Contoh:

<iframe src="https://docs.google.com/gview?url=URL_PDF&embedded=true"></iframe>


Mozilla PDF.js

Open-source library dari Mozilla untuk menampilkan PDF di web.

Bisa dikustomisasi tampilannya.

React-PDF (wrapper dari PDF.js untuk React)

Lebih mudah digunakan di aplikasi React.

Contoh: npm install @react-pdf-viewer

PDFObject

Library ringan untuk embed PDF dengan fallback otomatis.

✍️ B. Menampilkan + Memberi Anotasi (Edit Sederhana)

PDF.js + Canvas Overlay

Tambahkan canvas untuk menggambar, menulis, atau menandatangani.

pdf-annotate.js / pdfjs-annotate

Library open-source untuk highlight, komentar, dan tanda tangan di PDF.

Fabric.js + PDF.js

Untuk menggambar bebas di atas tampilan PDF (misal tanda tangan digital).

🧰 C. Menampilkan + Mengedit Isi PDF (Teks, Gambar, Form)

PDFTron / Apryse WebViewer

Komersial (fitur lengkap): edit teks, gambar, form, tanda tangan.

Bisa offline & di-host di server sendiri.

PDF.js Express

Versi ringan dari PDFTron, ada versi gratis untuk kebutuhan dasar.

PSPDFKit

Komersial juga; tampilan modern, fitur lengkap (form, tanda tangan, highlight).

PDFLib.js (atau pdf-lib)

Bisa edit PDF lewat JavaScript (tanpa tampilan UI).

Cocok untuk menambah teks, tanda tangan, atau menggabungkan file.

jsPDF

Untuk membuat atau memodifikasi PDF baru di sisi frontend.

Banyak dipakai untuk export laporan, invoice, dll.

⚙️ D. Server-side PDF Processing (Opsional)

Jika kamu ingin memproses PDF di backend, bisa gunakan:

PDFKit (Node.js)

Generate PDF secara dinamis di server.

pdf-lib (Node.js)

Untuk modifikasi PDF sebelum dikirim ke frontend.

Ghostscript / Poppler / pdftk

Tool CLI untuk konversi atau penggabungan PDF di server.

Laravel DomPDF / barryvdh/laravel-dompdf

Jika backend kamu pakai Laravel, untuk generate PDF dari HTML.

📦 E. Library Frontend Pendukung

Bisa dikombinasikan dengan viewer/editor:

html2canvas → menangkap tampilan layar (untuk export hasil anotasi).

FileSaver.js → menyimpan hasil PDF ke komputer user.

pdfjs-dist → core PDF.js library untuk manipulasi halaman.