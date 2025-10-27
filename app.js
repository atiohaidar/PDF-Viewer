const pdfUrl = "25.04.6801_bab1.pdf";
const canvas = document.getElementById("pdf-canvas");
const ctx = canvas.getContext("2d");
const prevPageBtn = document.getElementById("prev-page");
const nextPageBtn = document.getElementById("next-page");
const pageInfo = document.getElementById("page-info");
const zoomOutBtn = document.getElementById("zoom-out");
const zoomInBtn = document.getElementById("zoom-in");

let pdfDoc = null;
let currentPage = 1;
let currentScale = 1;
const MIN_SCALE = 0.6;
const MAX_SCALE = 3;
const SCALE_STEP = 0.2;

// Configure PDF.js worker shipped via CDN
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.worker.min.js";
}

async function renderPage(pageNumber) {
  if (!pdfDoc) return;

  const page = await pdfDoc.getPage(pageNumber);
  const viewport = page.getViewport({ scale: currentScale });

  canvas.height = viewport.height;
  canvas.width = viewport.width;

  const renderContext = {
    canvasContext: ctx,
    viewport,
  };

  await page.render(renderContext).promise;
  pageInfo.textContent = `Halaman ${currentPage} / ${pdfDoc.numPages}`;
  prevPageBtn.disabled = currentPage <= 1;
  nextPageBtn.disabled = currentPage >= pdfDoc.numPages;
  zoomOutBtn.disabled = currentScale <= MIN_SCALE;
  zoomInBtn.disabled = currentScale >= MAX_SCALE;
}

async function loadDocument() {
  try {
    pdfDoc = await pdfjsLib.getDocument(pdfUrl).promise;
    currentPage = 1;
    currentScale = 1;
    await renderPage(currentPage);
  } catch (error) {
    console.error("Gagal memuat PDF:", error);
    pageInfo.textContent = "Gagal memuat PDF";
  }
}

prevPageBtn.addEventListener("click", async () => {
  if (currentPage <= 1) return;
  currentPage -= 1;
  await renderPage(currentPage);
});

nextPageBtn.addEventListener("click", async () => {
  if (!pdfDoc || currentPage >= pdfDoc.numPages) return;
  currentPage += 1;
  await renderPage(currentPage);
});

zoomOutBtn.addEventListener("click", async () => {
  if (currentScale <= MIN_SCALE) return;
  currentScale = Math.max(MIN_SCALE, +(currentScale - SCALE_STEP).toFixed(2));
  await renderPage(currentPage);
});

zoomInBtn.addEventListener("click", async () => {
  if (currentScale >= MAX_SCALE) return;
  currentScale = Math.min(MAX_SCALE, +(currentScale + SCALE_STEP).toFixed(2));
  await renderPage(currentPage);
});

const packageGroups = [
  {
    title: "A. Hanya Menampilkan PDF (Viewer)",
    description:
      "Opsi untuk embed atau menampilkan PDF tanpa kemampuan edit.",
    packages: [
      {
        name: "HTML <iframe> / <embed>",
        summary:
          "Menampilkan PDF langsung menggunakan kemampuan bawaan browser.",
        features: [
          "Tidak perlu library tambahan",
          "Bergantung pada dukungan PDF di browser pengguna",
          "Tidak ada kontrol UI kustom",
        ],
      },
      {
        name: "Google Docs Viewer",
        summary:
          "Menampilkan PDF melalui layanan Google dengan link publik.",
        features: [
          "Mendukung preview jarak jauh",
          "Perlu akses internet dan URL publik",
          "Kontrol standar dari Google Docs Viewer",
        ],
      },
      {
        name: "Mozilla PDF.js",
        summary:
          "Library open-source untuk menampilkan PDF dengan kontrol kustom.",
        features: [
          "Akses penuh ke API rendering",
          "Bisa kustomisasi toolbar, tema, maupun integrasi fitur tambahan",
          "Didukung luas oleh komunitas",
        ],
      },
      {
        name: "React-PDF (@react-pdf-viewer)",
        summary:
          "Wrapper PDF.js untuk React dengan komponen siap pakai.",
        features: [
          "Integrasi mudah di aplikasi React",
          "Plugin tambahan seperti thumbnail, search, full screen",
          "Memerlukan ekosistem React",
        ],
      },
      {
        name: "PDFObject",
        summary:
          "Library ringan untuk embed PDF dengan fallback otomatis.",
        features: [
          "Fallback jika browser tidak mendukung PDF",
          "Konfigurasi sederhana",
          "Fokus pada embedding, bukan interaksi lanjutan",
        ],
      },
    ],
  },
  {
    title: "B. Menampilkan + Anotasi Sederhana",
    description:
      "Tambahkan highlight, komentar, atau coretan di atas tampilan PDF.",
    packages: [
      {
        name: "PDF.js + Canvas Overlay",
        summary: "Menggunakan layer tambahan untuk menggambar di atas PDF.",
        features: [
          "Fleksibel untuk anotasi kustom",
          "Memerlukan implementasi manual untuk penyimpanan",
          "Cocok untuk tanda tangan digital sederhana",
        ],
      },
      {
        name: "pdf-annotate.js / pdfjs-annotate",
        summary:
          "Library open-source untuk highlight, komentar, dan tanda tangan.",
        features: [
          "Mendukung highlight dan komentar out-of-the-box",
          "Integrasi dengan PDF.js",
          "Perlu backend untuk simpan perubahan permanen",
        ],
      },
      {
        name: "Fabric.js + PDF.js",
        summary:
          "Kombinasi canvas editor Fabric.js dengan viewer PDF.js.",
        features: [
          "UI gambar bebas yang kaya",
          "Dapat menambah shape, teks, atau tanda tangan",
          "Memerlukan sinkronisasi transformasi canvas",
        ],
      },
    ],
  },
  {
    title: "C. Menampilkan + Mengedit Isi PDF",
    description:
      "Solusi lengkap untuk edit teks, gambar, form, dan tanda tangan.",
    packages: [
      {
        name: "PDFTron / Apryse WebViewer",
        summary:
          "Platform komersial dengan fitur editing lengkap dan hosting mandiri.",
        features: [
          "Edit teks dan gambar langsung",
          "Dukungan form, tanda tangan, dan kolaborasi",
          "Lisensi berbayar dengan opsi trial",
        ],
      },
      {
        name: "PDF.js Express",
        summary:
          "Versi ringan dari PDFTron dengan fitur viewer + anotasi.",
        features: [
          "Ada versi gratis untuk kebutuhan dasar",
          "UI modern dengan toolbar siap pakai",
          "Upgrade berbayar untuk fitur lanjutan",
        ],
      },
      {
        name: "PSPDFKit",
        summary:
          "Toolkit komersial dengan pengalaman pengguna modern.",
        features: [
          "Kolaborasi real-time dan ekspor",
          "Mendukung form, highlight, tanda tangan",
          "Lisensi premium",
        ],
      },
      {
        name: "PDFLib.js (pdf-lib)",
        summary:
          "Manipulasi struktur PDF via JavaScript tanpa UI bawaan.",
        features: [
          "Tambahkan teks, gambar, ataupun tanda tangan",
          "Cocok untuk pre-processing sebelum ditampilkan",
          "Membutuhkan viewer terpisah untuk pratinjau",
        ],
      },
      {
        name: "jsPDF",
        summary:
          "Library frontend populer untuk membuat atau memodifikasi PDF baru.",
        features: [
          "Digunakan untuk export laporan/invoice",
          "Dapat menggabungkan teks, tabel, dan gambar",
          "Kurang cocok untuk editing dokumen besar",
        ],
      },
    ],
  },
  {
    title: "D. Pemrosesan PDF di Server",
    description:
      "Opsi backend untuk generasi atau manipulasi PDF sebelum dikirim.",
    packages: [
      {
        name: "PDFKit (Node.js)",
        summary: "Generate PDF dinamis di sisi server Node.js.",
        features: [
          "Buat laporan atau invoice dari template",
          "Streaming langsung ke response HTTP",
          "API deklaratif untuk teks, gambar, vector",
        ],
      },
      {
        name: "pdf-lib (Node.js)",
        summary:
          "Pakai di backend untuk menggabungkan atau memodifikasi dokumen.",
        features: [
          "Gabungkan beberapa PDF",
          "Isi form atau tambahkan metadata",
          "Tidak menyediakan UI",
        ],
      },
      {
        name: "Ghostscript / Poppler / pdftk",
        summary:
          "Toolkit CLI kuat untuk konversi, kompresi, atau split PDF.",
        features: [
          "Kaya fitur melalui command-line",
          "Cocok untuk batch processing",
          "Perlu instalasi server-side",
        ],
      },
      {
        name: "Laravel DomPDF (barryvdh/laravel-dompdf)",
        summary:
          "Integrasi Laravel untuk generate PDF dari HTML.",
        features: [
          "Render Blade template menjadi PDF",
          "Dukungan styling CSS dasar",
          "Bergantung pada stack Laravel",
        ],
      },
    ],
  },
  {
    title: "E. Library Pendukung Frontend",
    description:
      "Dapat dikombinasikan dengan viewer/editor untuk alur kerja lanjutan.",
    packages: [
      {
        name: "html2canvas",
        summary: "Menangkap tampilan layar untuk diekspor ke gambar.",
        features: [
          "Mempermudah export anotasi sebagai gambar",
          "Bekerja di sisi frontend",
          "Presisi tergantung dukungan CSS",
        ],
      },
      {
        name: "FileSaver.js",
        summary:
          "Menyimpan blob atau data backend ke file di perangkat pengguna.",
        features: [
          "Sering dipakai untuk download hasil edit",
          "API sederhana window.saveAs",
          "Butuh integrasi dengan data PDF",
        ],
      },
      {
        name: "pdfjs-dist",
        summary:
          "Package npm inti dari PDF.js untuk rendering di web.",
        features: [
          "Bisa dipakai dengan bundler modern",
          "Memberikan API tingkat rendah",
          "Memerlukan setup worker dan styling sendiri",
        ],
      },
    ],
  },
];

function renderPackageGroups() {
  const container = document.getElementById("package-groups");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  packageGroups.forEach((group) => {
    const groupCard = document.createElement("article");
    groupCard.className = "package-group-card";

    const title = document.createElement("h3");
    title.textContent = group.title;
    groupCard.appendChild(title);

    const description = document.createElement("p");
    description.textContent = group.description;
    groupCard.appendChild(description);

    group.packages.forEach((pkg) => {
      const packageCard = document.createElement("div");
      packageCard.className = "package-card";

      const packageTitle = document.createElement("h4");
      packageTitle.textContent = pkg.name;
      packageCard.appendChild(packageTitle);

      const packageSummary = document.createElement("p");
      packageSummary.textContent = pkg.summary;
      packageCard.appendChild(packageSummary);

      if (pkg.features && pkg.features.length > 0) {
        const featureList = document.createElement("ul");
        pkg.features.forEach((feature) => {
          const li = document.createElement("li");
          li.textContent = feature;
          featureList.appendChild(li);
        });
        packageCard.appendChild(featureList);
      }

      groupCard.appendChild(packageCard);
    });

    fragment.appendChild(groupCard);
  });

  container.appendChild(fragment);
}

renderPackageGroups();
loadDocument();
