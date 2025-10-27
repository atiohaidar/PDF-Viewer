import React, { useState, useRef, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import * as pdfjsLib from 'pdfjs-dist';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Eye, Globe, FileText, CheckCircle, XCircle, Info } from 'lucide-react';
import { libraryInfo } from '../data/libraryInfo';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

const ViewerPDF = () => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [pdfFile] = useState('/25.04.6801_bab1.pdf');
  
  // PDF.js native implementation
  const canvasRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [nativePageNumber, setNativePageNumber] = useState(1);
  const [nativeScale, setNativeScale] = useState(1.0);

  // Load PDF with native PDF.js
  useEffect(() => {
    const loadPDF = async () => {
      try {
        const pdf = await pdfjsLib.getDocument(pdfFile).promise;
        setPdfDoc(pdf);
        renderPage(1, 1.0, pdf);
      } catch (error) {
        console.error('Error loading PDF:', error);
      }
    };
    loadPDF();
  }, [pdfFile]);

  const renderPage = async (pageNum, currentScale, pdf = pdfDoc) => {
    if (!pdf) return;
    
    try {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: currentScale });
      
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      
      const renderContext = {
        canvasContext: context,
        viewport: viewport
      };
      
      await page.render(renderContext).promise;
    } catch (error) {
      console.error('Error rendering page:', error);
    }
  };

  // React-PDF handlers
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const goToPrevPage = () => {
    setPageNumber(prev => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    setPageNumber(prev => Math.min(numPages || 1, prev + 1));
  };

  const zoomIn = () => {
    setScale(prev => Math.min(3, prev + 0.2));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(0.5, prev - 0.2));
  };

  // Native PDF.js handlers
  const goToPrevPageNative = () => {
    const newPage = Math.max(1, nativePageNumber - 1);
    setNativePageNumber(newPage);
    renderPage(newPage, nativeScale);
  };

  const goToNextPageNative = () => {
    const maxPages = pdfDoc ? pdfDoc.numPages : 1;
    const newPage = Math.min(maxPages, nativePageNumber + 1);
    setNativePageNumber(newPage);
    renderPage(newPage, nativeScale);
  };

  const zoomInNative = () => {
    const newScale = Math.min(3, nativeScale + 0.2);
    setNativeScale(newScale);
    renderPage(nativePageNumber, newScale);
  };

  const zoomOutNative = () => {
    const newScale = Math.max(0.5, nativeScale - 0.2);
    setNativeScale(newScale);
    renderPage(nativePageNumber, newScale);
  };

  // Component untuk menampilkan detail library
  const LibraryCard = ({ title, icon, info, demo }) => (
    <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 border-b">
        <div className="flex items-center gap-2 mb-2">
          {icon}
          <h3 className="font-semibold text-lg">{title}</h3>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            {info.license}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        {demo}
        
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-green-700 mb-2 flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              Kelebihan
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {info.pros.map((pro, index) => (
                <li key={index} className="flex items-start gap-1">
                  <span className="text-green-500 mt-0.5">•</span>
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-red-700 mb-2 flex items-center gap-1">
              <XCircle className="w-4 h-4" />
              Kekurangan
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {info.cons.map((con, index) => (
                <li key={index} className="flex items-start gap-1">
                  <span className="text-red-500 mt-0.5">•</span>
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-800 mb-2 flex items-center gap-1">
            <Info className="w-4 h-4" />
            Real Case Usage
          </h4>
          <ul className="text-sm text-blue-700 space-y-1">
            {info.realCases.map((useCase, index) => (
              <li key={index} className="flex items-start gap-1">
                <span className="text-blue-500 mt-0.5">→</span>
                {useCase}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Eye className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          A. Hanya Menampilkan PDF (Viewer)
        </h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        Berbagai opsi untuk embed atau menampilkan PDF tanpa kemampuan edit dengan detail lisensi, kelebihan/kekurangan, dan real case usage.
      </p>

      {/* HTML Native Methods */}
      <LibraryCard
        title="HTML <iframe>"
        icon={<Globe className="w-5 h-5 text-green-600" />}
        info={libraryInfo.iframe}
        demo={
          <div className="bg-gray-100 p-2 rounded">
            <iframe
              src={pdfFile}
              width="100%"
              height="200"
              title="PDF Viewer dengan iframe"
              className="border rounded"
            />
          </div>
        }
      />

      <LibraryCard
        title="HTML <embed>"
        icon={<Globe className="w-5 h-5 text-red-600" />}
        info={libraryInfo.embed}
        demo={
          <div className="bg-gray-100 p-2 rounded">
            <embed
              src={pdfFile}
              width="100%"
              height="200"
              type="application/pdf"
              className="border rounded"
            />
          </div>
        }
      />

      <LibraryCard
        title="Google Docs Viewer"
        icon={<Globe className="w-5 h-5 text-blue-600" />}
        info={libraryInfo.googleDocs}
        demo={
          <div className="bg-blue-50 p-2 rounded">
            <p className="text-sm text-blue-700 mb-2">Demo dengan file publik:</p>
            <iframe
              src="https://docs.google.com/gview?url=https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf&embedded=true"
              width="100%"
              height="200"
              title="Google Docs Viewer Demo"
              className="border rounded"
            />
          </div>
        }
      />

      <LibraryCard
        title="React-PDF (@react-pdf-viewer)"
        icon={<FileText className="w-5 h-5 text-purple-600" />}
        info={libraryInfo.reactPDF}
        demo={
          <div>
            <div className="flex items-center justify-between mb-3 p-2 bg-gray-50 rounded">
              <button
                onClick={goToPrevPage}
                disabled={pageNumber <= 1}
                className="p-1 rounded bg-white border disabled:opacity-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="text-sm">
                Halaman {pageNumber} dari {numPages || '?'}
              </span>
              
              <button
                onClick={goToNextPage}
                disabled={pageNumber >= (numPages || 1)}
                className="p-1 rounded bg-white border disabled:opacity-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <div className="flex gap-1">
                <button
                  onClick={zoomOut}
                  className="p-1 rounded bg-white border"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={zoomIn}
                  className="p-1 rounded bg-white border"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="border rounded overflow-auto max-h-80">
              <Document
                file={pdfFile}
                onLoadSuccess={onDocumentLoadSuccess}
                loading={<div className="p-4 text-center">Loading PDF...</div>}
                error={<div className="p-4 text-center text-red-600">Error loading PDF</div>}
              >
                <Page 
                  pageNumber={pageNumber} 
                  scale={scale}
                  loading={<div className="p-4 text-center">Loading page...</div>}
                />
              </Document>
            </div>
          </div>
        }
      />

      <LibraryCard
        title="Mozilla PDF.js (Native)"
        icon={<FileText className="w-5 h-5 text-orange-600" />}
        info={libraryInfo.pdfjs}
        demo={
          <div>
            <div className="flex items-center justify-between mb-3 p-2 bg-gray-50 rounded">
              <button
                onClick={goToPrevPageNative}
                disabled={nativePageNumber <= 1}
                className="p-1 rounded bg-white border disabled:opacity-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="text-sm">
                Halaman {nativePageNumber} dari {pdfDoc?.numPages || '?'}
              </span>
              
              <button
                onClick={goToNextPageNative}
                disabled={nativePageNumber >= (pdfDoc?.numPages || 1)}
                className="p-1 rounded bg-white border disabled:opacity-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <div className="flex gap-1">
                <button
                  onClick={zoomOutNative}
                  className="p-1 rounded bg-white border"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={zoomInNative}
                  className="p-1 rounded bg-white border"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="border rounded overflow-auto max-h-80 bg-gray-100 flex justify-center">
              <canvas ref={canvasRef} className="max-w-full" />
            </div>
          </div>
        }
      />

      <LibraryCard
        title="PDFObject"
        icon={<FileText className="w-5 h-5 text-indigo-600" />}
        info={libraryInfo.pdfObject}
        demo={
          <div className="bg-indigo-50 p-4 rounded">
            <h4 className="font-medium text-indigo-800 mb-2">Simulasi PDFObject:</h4>
            <div className="bg-white border-2 border-dashed border-indigo-300 p-4 rounded text-center">
              <div className="text-indigo-600 mb-2">📄 PDF Container</div>
              <div className="text-sm text-gray-600 mb-3">
                Browser mendukung PDF ✅
              </div>
              <iframe
                src={pdfFile}
                width="100%"
                height="200"
                title="PDFObject Simulation"
                className="border rounded"
              />
              <div className="text-xs text-gray-500 mt-2">
                Fallback: <a href={pdfFile} className="text-blue-600 underline">Download PDF</a>
              </div>
            </div>
          </div>
        }
      />

      {/* Summary Comparison */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-4">📊 Ringkasan Perbandingan</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Library</th>
                <th className="text-left p-2">Lisensi</th>
                <th className="text-left p-2">Kompleksitas</th>
                <th className="text-left p-2">Best For</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              <tr className="border-b">
                <td className="p-2 font-medium">iframe/embed</td>
                <td className="p-2">Free</td>
                <td className="p-2">⭐ Sangat Mudah</td>
                <td className="p-2">Prototype cepat</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-medium">Google Docs</td>
                <td className="p-2">Free</td>
                <td className="p-2">⭐ Sangat Mudah</td>
                <td className="p-2">File publik</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-medium">PDFObject</td>
                <td className="p-2">MIT</td>
                <td className="p-2">⭐⭐ Mudah</td>
                <td className="p-2">Production dengan fallback</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-medium">React-PDF</td>
                <td className="p-2">MIT</td>
                <td className="p-2">⭐⭐⭐ Sedang</td>
                <td className="p-2">Aplikasi React</td>
              </tr>
              <tr>
                <td className="p-2 font-medium">PDF.js Native</td>
                <td className="p-2">Apache 2.0</td>
                <td className="p-2">⭐⭐⭐⭐ Kompleks</td>
                <td className="p-2">Kontrol maksimal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewerPDF;
