import React, { useState } from 'react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import { Edit3, Crown, Zap, Code, FileText } from 'lucide-react';

const EditPDF = () => {
  const [status, setStatus] = useState('');

  // Demo PDFLib.js untuk manipulasi PDF
  const handlePDFLibDemo = async () => {
    setStatus('Membuat PDF dengan fitur editing menggunakan pdf-lib...');
    
    try {
      const pdfDoc = await PDFDocument.create();
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      
      const page = pdfDoc.addPage([600, 800]);
      const { width, height } = page.getSize();
      
      // Header
      page.drawText('Demo Editing PDF dengan pdf-lib', {
        x: 50,
        y: height - 50,
        size: 20,
        font: boldFont,
        color: rgb(0.1, 0.1, 0.1),
      });
      
      // Simulasi form fields
      page.drawText('Form yang dapat diisi:', {
        x: 50,
        y: height - 100,
        size: 14,
        font: boldFont,
        color: rgb(0.2, 0.2, 0.2),
      });
      
      // Field boxes
      const fields = [
        { label: 'Nama:', value: 'John Doe', y: 120 },
        { label: 'Email:', value: 'john@example.com', y: 150 },
        { label: 'Tanggal:', value: new Date().toLocaleDateString(), y: 180 }
      ];
      
      fields.forEach(field => {
        const y = height - field.y;
        page.drawText(field.label, {
          x: 50,
          y: y,
          size: 12,
          font: font,
          color: rgb(0.3, 0.3, 0.3),
        });
        
        // Field box
        page.drawRectangle({
          x: 120,
          y: y - 5,
          width: 200,
          height: 20,
          borderColor: rgb(0.7, 0.7, 0.7),
          borderWidth: 1,
        });
        
        // Field value
        page.drawText(field.value, {
          x: 125,
          y: y,
          size: 11,
          font: font,
          color: rgb(0, 0, 0),
        });
      });
      
      // Signature area
      page.drawText('Area Tanda Tangan:', {
        x: 50,
        y: height - 250,
        size: 14,
        font: boldFont,
        color: rgb(0.2, 0.2, 0.2),
      });
      
      page.drawRectangle({
        x: 50,
        y: height - 350,
        width: 300,
        height: 80,
        borderColor: rgb(0.5, 0.5, 0.5),
        borderWidth: 2,
        borderDashArray: [5, 5],
      });
      
      page.drawText('Tanda tangan digital dapat ditambahkan di sini', {
        x: 60,
        y: height - 320,
        size: 10,
        font: font,
        color: rgb(0.5, 0.5, 0.5),
      });
      
      // Watermark
      page.drawText('DRAFT', {
        x: 400,
        y: height - 400,
        size: 48,
        font: boldFont,
        color: rgb(0.9, 0.9, 0.9),
        rotate: { type: 'degrees', angle: -45 },
      });
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, 'pdf-editing-demo.pdf');
      
      setStatus('PDF dengan fitur editing berhasil dibuat!');
      setTimeout(() => setStatus(''), 3000);
      
    } catch (error) {
      setStatus('Error: ' + error.message);
      setTimeout(() => setStatus(''), 3000);
    }
  };

  // Demo jsPDF untuk membuat invoice
  const handleInvoiceDemo = () => {
    setStatus('Membuat invoice dengan jsPDF...');
    
    try {
      const doc = new jsPDF();
      
      // Header invoice
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('INVOICE', 150, 30);
      
      // Company info
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('PT. Contoh Perusahaan', 20, 60);
      doc.text('Jl. Contoh No. 123', 20, 70);
      doc.text('Jakarta, Indonesia', 20, 80);
      
      // Invoice details
      doc.text('Invoice #: INV-2024-001', 120, 60);
      doc.text('Tanggal: ' + new Date().toLocaleDateString(), 120, 70);
      doc.text('Jatuh Tempo: ' + new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString(), 120, 80);
      
      // Client info
      doc.text('Kepada:', 20, 110);
      doc.text('PT. Klien Contoh', 20, 120);
      doc.text('Jl. Klien No. 456', 20, 130);
      
      // Table header
      const startY = 160;
      doc.setFillColor(240, 240, 240);
      doc.rect(20, startY, 170, 10, 'F');
      
      doc.setFont('helvetica', 'bold');
      doc.text('Deskripsi', 25, startY + 7);
      doc.text('Qty', 120, startY + 7);
      doc.text('Harga', 140, startY + 7);
      doc.text('Total', 165, startY + 7);
      
      // Table content
      doc.setFont('helvetica', 'normal');
      const items = [
        { desc: 'Konsultasi PDF Viewer', qty: 10, price: 500000 },
        { desc: 'Implementasi React', qty: 20, price: 750000 },
        { desc: 'Testing & Deployment', qty: 5, price: 300000 }
      ];
      
      let currentY = startY + 15;
      let subtotal = 0;
      
      items.forEach(item => {
        const total = item.qty * item.price;
        subtotal += total;
        
        doc.text(item.desc, 25, currentY);
        doc.text(item.qty.toString(), 125, currentY);
        doc.text(item.price.toLocaleString(), 140, currentY);
        doc.text(total.toLocaleString(), 165, currentY);
        currentY += 10;
      });
      
      // Totals
      const tax = subtotal * 0.11;
      const grandTotal = subtotal + tax;
      
      currentY += 10;
      doc.line(120, currentY, 190, currentY);
      currentY += 10;
      
      doc.text('Subtotal:', 120, currentY);
      doc.text(subtotal.toLocaleString(), 165, currentY);
      currentY += 10;
      
      doc.text('PPN (11%):', 120, currentY);
      doc.text(tax.toLocaleString(), 165, currentY);
      currentY += 10;
      
      doc.setFont('helvetica', 'bold');
      doc.text('Total:', 120, currentY);
      doc.text(grandTotal.toLocaleString(), 165, currentY);
      
      // Footer
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text('Terima kasih atas kepercayaan Anda!', 20, 270);
      
      doc.save('invoice-demo.pdf');
      
      setStatus('Invoice berhasil dibuat dengan jsPDF!');
      setTimeout(() => setStatus(''), 3000);
      
    } catch (error) {
      setStatus('Error: ' + error.message);
      setTimeout(() => setStatus(''), 3000);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Edit3 className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          C. Menampilkan + Mengedit Isi PDF
        </h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        Solusi lengkap untuk edit teks, gambar, form, dan tanda tangan dalam PDF.
      </p>

      {/* Commercial Solutions */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-5 h-5 text-yellow-600" />
            <h3 className="font-semibold text-yellow-800">PDFTron/Apryse WebViewer</h3>
          </div>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Edit teks dan gambar langsung</li>
            <li>• Form, tanda tangan, kolaborasi</li>
            <li>• Lisensi berbayar + trial</li>
            <li>• Hosting mandiri tersedia</li>
          </ul>
          <div className="mt-3 p-2 bg-yellow-100 rounded text-xs text-yellow-800">
            💡 Enterprise solution dengan fitur lengkap
          </div>
        </div>

        <div className="border border-blue-200 bg-blue-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-800">PDF.js Express</h3>
          </div>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Versi ringan dari PDFTron</li>
            <li>• Gratis untuk kebutuhan dasar</li>
            <li>• UI modern dengan toolbar</li>
            <li>• Upgrade berbayar untuk fitur lanjutan</li>
          </ul>
          <div className="mt-3 p-2 bg-blue-100 rounded text-xs text-blue-800">
            🆓 Free tier tersedia untuk development
          </div>
        </div>

        <div className="border border-green-200 bg-green-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-800">PSPDFKit</h3>
          </div>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• Pengalaman pengguna modern</li>
            <li>• Kolaborasi real-time</li>
            <li>• Form, highlight, tanda tangan</li>
            <li>• Lisensi premium</li>
          </ul>
          <div className="mt-3 p-2 bg-green-100 rounded text-xs text-green-800">
            ⚡ Focus pada performa dan UX modern
          </div>
        </div>
      </div>

      {/* Commercial Solutions Demo */}
      <div className="mb-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Crown className="w-5 h-5 text-purple-600" />
            Commercial Solutions Preview
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-blue-800 mb-2">PDF.js Express Interface:</h4>
              <div className="bg-blue-50 border rounded p-4">
                <div className="bg-white border rounded p-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm border-b pb-2">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">📄</div>
                    <span>document.pdf</span>
                    <div className="ml-auto flex gap-1">
                      <button className="px-2 py-1 bg-gray-100 rounded text-xs">💾</button>
                      <button className="px-2 py-1 bg-gray-100 rounded text-xs">🖨️</button>
                      <button className="px-2 py-1 bg-gray-100 rounded text-xs">📤</button>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 text-xs">
                    <button className="px-2 py-1 bg-yellow-200 rounded">Highlight</button>
                    <button className="px-2 py-1 bg-blue-200 rounded">Comment</button>
                    <button className="px-2 py-1 bg-green-200 rounded">Sign</button>
                    <button className="px-2 py-1 bg-red-200 rounded">Redact</button>
                  </div>
                  
                  <div className="bg-gray-100 h-32 rounded flex items-center justify-center text-gray-500 text-sm">
                    📄 PDF Content Area<br/>
                    <span className="text-xs">Interactive editing tools</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-green-800 mb-2">PSPDFKit Interface:</h4>
              <div className="bg-green-50 border rounded p-4">
                <div className="bg-white border rounded p-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm border-b pb-2">
                    <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center text-white text-xs">📋</div>
                    <span>contract.pdf</span>
                    <div className="ml-auto flex gap-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-xs text-green-600">2 users online</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 text-xs">
                    <button className="px-2 py-1 bg-purple-200 rounded">✏️ Edit</button>
                    <button className="px-2 py-1 bg-orange-200 rounded">📝 Form</button>
                    <button className="px-2 py-1 bg-pink-200 rounded">✍️ Sign</button>
                    <button className="px-2 py-1 bg-cyan-200 rounded">👥 Share</button>
                  </div>
                  
                  <div className="bg-gray-100 h-32 rounded flex items-center justify-center text-gray-500 text-sm">
                    📄 Real-time Collaboration<br/>
                    <span className="text-xs">Live cursors & comments</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-600">
            <strong>Note:</strong> Ini adalah simulasi interface. Implementasi sebenarnya memerlukan lisensi dan setup khusus dari vendor masing-masing.
          </div>
        </div>
      </div>

      {/* Open Source / Free Demos */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <Code className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-lg">PDFLib.js Demo</h3>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            Manipulasi struktur PDF via JavaScript tanpa UI bawaan.
          </p>
          
          <div className="bg-purple-50 p-4 rounded-lg mb-4">
            <h4 className="font-medium text-purple-800 mb-2">Fitur:</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Tambah teks, gambar, tanda tangan</li>
              <li>• Pre-processing sebelum ditampilkan</li>
              <li>• Butuh viewer terpisah untuk pratinjau</li>
              <li>• Cocok untuk form filling otomatis</li>
            </ul>
          </div>
          
          <button
            onClick={handlePDFLibDemo}
            className="w-full bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
          >
            Demo PDF Editing
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-orange-600" />
            <h3 className="font-semibold text-lg">jsPDF Demo</h3>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            Library frontend populer untuk membuat atau memodifikasi PDF baru.
          </p>
          
          <div className="bg-orange-50 p-4 rounded-lg mb-4">
            <h4 className="font-medium text-orange-800 mb-2">Fitur:</h4>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>• Export laporan/invoice</li>
              <li>• Teks, tabel, gambar kombinasi</li>
              <li>• Kurang cocok untuk dokumen besar</li>
              <li>• Plugin untuk chart dan barcode</li>
            </ul>
          </div>
          
          <button
            onClick={handleInvoiceDemo}
            className="w-full bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition-colors"
          >
            Demo Invoice Generator
          </button>
        </div>
      </div>

      {status && (
        <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg">
          <p className="text-green-700 text-center">{status}</p>
        </div>
      )}

      {/* Implementation Notes */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2">Catatan Implementasi:</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <strong>Solusi Komersial:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Fitur lengkap out-of-the-box</li>
              <li>Support dan dokumentasi premium</li>
              <li>Cocok untuk aplikasi enterprise</li>
            </ul>
          </div>
          <div>
            <strong>Solusi Open Source:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Fleksibilitas tinggi untuk kustomisasi</li>
              <li>Perlu development effort lebih banyak</li>
              <li>Cocok untuk kebutuhan spesifik</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPDF;
