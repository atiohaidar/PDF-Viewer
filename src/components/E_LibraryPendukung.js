import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import { Download, Camera, FileText } from 'lucide-react';

const LibraryPendukung = () => {
  const [captureStatus, setCaptureStatus] = useState('');
  const captureRef = useRef(null);

  const handleScreenCapture = async () => {
    if (!captureRef.current) return;
    
    setCaptureStatus('Mengambil screenshot...');
    try {
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true
      });
      
      canvas.toBlob((blob) => {
        saveAs(blob, 'pdf-viewer-screenshot.png');
        setCaptureStatus('Screenshot berhasil disimpan!');
        setTimeout(() => setCaptureStatus(''), 3000);
      });
    } catch (error) {
      setCaptureStatus('Error: ' + error.message);
      setTimeout(() => setCaptureStatus(''), 3000);
    }
  };

  const handleFileSave = () => {
    const sampleData = new Blob(['Ini adalah contoh data yang disimpan menggunakan FileSaver.js'], 
      { type: 'text/plain;charset=utf-8' });
    saveAs(sampleData, 'sample-file.txt');
  };

  const handlePDFJSDistDemo = () => {
    // Demo sederhana menggunakan pdfjs-dist
    const info = `
pdfjs-dist adalah package npm inti dari PDF.js yang memberikan:
- API tingkat rendah untuk rendering PDF
- Kontrol penuh atas proses rendering
- Memerlukan setup worker dan styling manual
- Cocok untuk implementasi viewer kustom

Untuk menggunakan:
npm install pdfjs-dist
import * as pdfjsLib from 'pdfjs-dist';
    `;
    
    const blob = new Blob([info], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, 'pdfjs-dist-info.txt');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          E. Library Frontend Pendukung
        </h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        Library pendukung yang dapat dikombinasikan dengan viewer/editor untuk alur kerja lanjutan.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {/* html2canvas Demo */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Camera className="w-5 h-5" />
            html2canvas
          </h3>
          
          <div ref={captureRef} className="bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded mb-4">
            <h4 className="font-medium">Area untuk di-capture</h4>
            <p className="text-sm text-gray-600">
              Ini adalah contoh konten yang akan di-screenshot menggunakan html2canvas.
            </p>
            <div className="mt-2 p-2 bg-white rounded text-xs">
              Timestamp: {new Date().toLocaleString()}
            </div>
          </div>
          
          <button
            onClick={handleScreenCapture}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Camera className="w-4 h-4" />
            Capture Screenshot
          </button>
          
          {captureStatus && (
            <p className="mt-2 text-sm text-center text-green-600">{captureStatus}</p>
          )}
          
          <div className="mt-4 text-sm text-gray-600">
            <strong>Fitur:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Export anotasi sebagai gambar</li>
              <li>Bekerja di sisi frontend</li>
              <li>Presisi tergantung dukungan CSS</li>
            </ul>
          </div>
        </div>

        {/* FileSaver.js Demo */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Download className="w-5 h-5" />
            FileSaver.js
          </h3>
          
          <p className="text-sm text-gray-600 mb-4">
            Menyimpan blob atau data backend ke file di perangkat pengguna.
          </p>
          
          <button
            onClick={handleFileSave}
            className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-2 mb-4"
          >
            <Download className="w-4 h-4" />
            Download Sample File
          </button>
          
          <div className="text-sm text-gray-600">
            <strong>Fitur:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Download hasil edit PDF</li>
              <li>API sederhana window.saveAs</li>
              <li>Butuh integrasi dengan data PDF</li>
            </ul>
          </div>
        </div>

        {/* pdfjs-dist Demo */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            pdfjs-dist
          </h3>
          
          <p className="text-sm text-gray-600 mb-4">
            Package npm inti dari PDF.js untuk rendering di web.
          </p>
          
          <button
            onClick={handlePDFJSDistDemo}
            className="w-full bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 mb-4"
          >
            <FileText className="w-4 h-4" />
            Download Info
          </button>
          
          <div className="text-sm text-gray-600">
            <strong>Fitur:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Bundler modern support</li>
              <li>API tingkat rendah</li>
              <li>Setup worker dan styling manual</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">Cara Penggunaan Kombinasi:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• <strong>html2canvas + FileSaver.js:</strong> Export hasil anotasi PDF sebagai gambar</li>
          <li>• <strong>pdfjs-dist + FileSaver.js:</strong> Render PDF kustom lalu simpan hasil modifikasi</li>
          <li>• <strong>Semua library:</strong> Workflow lengkap dari render → edit → capture → save</li>
        </ul>
      </div>
    </div>
  );
};

export default LibraryPendukung;
