import React, { useState, useRef, useEffect } from 'react';
import { fabric } from 'fabric';
import { saveAs } from 'file-saver';
import html2canvas from 'html2canvas';
import * as pdfjsLib from 'pdfjs-dist';
import { Pen, Square, Circle, Type, Download, Trash2, Palette } from 'lucide-react';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

const AnnotationPDF = () => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const pdfCanvasRef = useRef(null);
  const [selectedTool, setSelectedTool] = useState('pen');
  const [selectedColor, setSelectedColor] = useState('#ff0000');
  const [pdfDoc, setPdfDoc] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const pdfFile = '/25.04.6801_bab1.pdf';

  // Load PDF and render first page
  useEffect(() => {
    const loadPDF = async () => {
      try {
        const pdf = await pdfjsLib.getDocument(pdfFile).promise;
        setPdfDoc(pdf);
        setNumPages(pdf.numPages);
        await renderPDFPage(pdf, 1);
        setPdfLoaded(true);
      } catch (error) {
        console.error('Error loading PDF:', error);
      }
    };
    loadPDF();
  }, []);

  const renderPDFPage = async (pdf, pageNumber) => {
    try {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1.2 });
      
      const canvas = pdfCanvasRef.current;
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      
      const renderContext = {
        canvasContext: context,
        viewport: viewport
      };
      
      await page.render(renderContext).promise;
      
      // Initialize Fabric.js canvas after PDF is rendered
      initializeFabricCanvas(viewport.width, viewport.height);
    } catch (error) {
      console.error('Error rendering PDF page:', error);
    }
  };

  const initializeFabricCanvas = (width, height) => {
    // Dispose existing canvas if any
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.dispose();
    }

    // Initialize Fabric.js canvas overlay
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: width,
      height: height,
      backgroundColor: 'transparent'
    });
    
    fabricCanvasRef.current = canvas;

    // Enable drawing mode by default
    canvas.isDrawingMode = true;
    canvas.freeDrawingBrush.width = 2;
    canvas.freeDrawingBrush.color = selectedColor;
  };

  const changePage = async (newPage) => {
    if (pdfDoc && newPage >= 1 && newPage <= numPages) {
      setCurrentPage(newPage);
      await renderPDFPage(pdfDoc, newPage);
    }
  };

  useEffect(() => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.freeDrawingBrush.color = selectedColor;
    }
  }, [selectedColor]);

  const handleToolChange = (tool) => {
    setSelectedTool(tool);
    const canvas = fabricCanvasRef.current;
    
    if (tool === 'pen') {
      canvas.isDrawingMode = true;
      canvas.selection = false;
    } else {
      canvas.isDrawingMode = false;
      canvas.selection = true;
    }
  };

  const addRectangle = () => {
    const canvas = fabricCanvasRef.current;
    const rect = new fabric.Rect({
      left: 200,
      top: 150,
      width: 100,
      height: 60,
      fill: 'transparent',
      stroke: selectedColor,
      strokeWidth: 2
    });
    canvas.add(rect);
  };

  const addCircle = () => {
    const canvas = fabricCanvasRef.current;
    const circle = new fabric.Circle({
      left: 250,
      top: 180,
      radius: 30,
      fill: 'transparent',
      stroke: selectedColor,
      strokeWidth: 2
    });
    canvas.add(circle);
  };

  const addText = () => {
    const canvas = fabricCanvasRef.current;
    const text = new fabric.IText('Klik untuk edit teks', {
      left: 200,
      top: 200,
      fontSize: 16,
      fill: selectedColor,
      fontFamily: 'Arial'
    });
    canvas.add(text);
  };

  const addHighlight = () => {
    const canvas = fabricCanvasRef.current;
    const highlight = new fabric.Rect({
      left: 70,
      top: 120,
      width: 200,
      height: 20,
      fill: 'rgba(255, 255, 0, 0.3)',
      stroke: 'transparent',
      selectable: true
    });
    canvas.add(highlight);
  };

  const addSignature = () => {
    const canvas = fabricCanvasRef.current;
    const signature = new fabric.Text('Tanda Tangan Digital', {
      left: 350,
      top: 280,
      fontSize: 14,
      fill: selectedColor,
      fontFamily: 'Brush Script MT, cursive',
      fontStyle: 'italic'
    });
    canvas.add(signature);
  };

  const clearCanvas = () => {
    const canvas = fabricCanvasRef.current;
    if (canvas) {
      canvas.clear();
      canvas.renderAll();
    }
  };

  const saveAnnotation = async () => {
    try {
      // Method 1: Save as Fabric.js JSON
      const canvasData = fabricCanvasRef.current.toJSON();
      const jsonBlob = new Blob([JSON.stringify(canvasData, null, 2)], 
        { type: 'application/json' });
      saveAs(jsonBlob, `annotations-page-${currentPage}.json`);

      // Method 2: Save as image using html2canvas
      const canvasContainer = canvasRef.current.parentElement;
      const canvas = await html2canvas(canvasContainer, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true
      });
      
      canvas.toBlob((blob) => {
        saveAs(blob, `annotated-pdf-page-${currentPage}.png`);
      });

    } catch (error) {
      console.error('Error saving annotation:', error);
    }
  };

  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#000000'];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Pen className="w-6 h-6 text-orange-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          B. Menampilkan + Anotasi Sederhana
        </h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        Tambahkan highlight, komentar, atau coretan di atas tampilan PDF.
      </p>

      {/* PDF Navigation */}
      <div className="flex items-center justify-between mb-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center gap-2">
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage <= 1}
            className="px-3 py-1 bg-white border rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Prev
          </button>
          <span className="text-sm font-medium">
            Halaman {currentPage} dari {numPages} - {pdfFile}
          </span>
          <button
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage >= numPages}
            className="px-3 py-1 bg-white border rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
        <div className="text-sm text-blue-600">
          {pdfLoaded ? '✅ PDF Loaded' : '⏳ Loading PDF...'}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Tools:</span>
          <button
            onClick={() => handleToolChange('pen')}
            className={`p-2 rounded ${selectedTool === 'pen' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'} border`}
            title="Free Drawing"
          >
            <Pen className="w-4 h-4" />
          </button>
          <button
            onClick={() => { handleToolChange('select'); addRectangle(); }}
            className="p-2 rounded bg-white text-gray-600 border hover:bg-gray-100"
            title="Add Rectangle"
          >
            <Square className="w-4 h-4" />
          </button>
          <button
            onClick={() => { handleToolChange('select'); addCircle(); }}
            className="p-2 rounded bg-white text-gray-600 border hover:bg-gray-100"
            title="Add Circle"
          >
            <Circle className="w-4 h-4" />
          </button>
          <button
            onClick={() => { handleToolChange('select'); addText(); }}
            className="p-2 rounded bg-white text-gray-600 border hover:bg-gray-100"
            title="Add Text"
          >
            <Type className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Colors:</span>
          <div className="flex gap-1">
            {colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded border-2 ${selectedColor === color ? 'border-gray-800' : 'border-gray-300'}`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={addHighlight}
            className="px-3 py-1 text-sm bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300"
          >
            Highlight
          </button>
          <button
            onClick={addSignature}
            className="px-3 py-1 text-sm bg-blue-200 text-blue-800 rounded hover:bg-blue-300"
          >
            Signature
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={clearCanvas}
            className="p-2 rounded bg-red-100 text-red-600 border border-red-200 hover:bg-red-200"
            title="Clear Annotations"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={saveAnnotation}
            className="p-2 rounded bg-green-600 text-white hover:bg-green-700"
            title="Save Annotation"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="border border-gray-300 rounded-lg overflow-hidden mb-6 bg-white">
        <div className="relative">
          {/* PDF Background Canvas */}
          <canvas 
            ref={pdfCanvasRef} 
            className="absolute top-0 left-0 z-0"
            style={{ display: pdfLoaded ? 'block' : 'none' }}
          />
          {/* Fabric.js Annotation Canvas Overlay */}
          <canvas 
            ref={canvasRef} 
            className="absolute top-0 left-0 z-10"
            style={{ display: pdfLoaded ? 'block' : 'none' }}
          />
          {/* Loading State */}
          {!pdfLoaded && (
            <div className="flex items-center justify-center h-96 bg-gray-100">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-gray-600">Loading PDF untuk anotasi...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* pdf-annotate.js Demo */}
      <div className="mb-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Palette className="w-5 h-5 text-green-600" />
            pdf-annotate.js Demo
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Library open-source untuk highlight, komentar, dan tanda tangan di PDF dengan integrasi PDF.js.
              </p>
              
              <div className="bg-gray-100 p-4 rounded mb-4">
                <code className="text-sm">
                  {`// pdf-annotate.js Usage
import PDFAnnotate from 'pdf-annotate.js';

const annotate = new PDFAnnotate('container', {
  documentId: 'document-id',
  pdfDocument: pdfDoc,
  scale: 1,
  rotate: 0
});

// Add highlight
annotate.addAnnotation({
  type: 'highlight',
  page: 1,
  color: 'yellow',
  rectangles: [{ x: 100, y: 200, width: 150, height: 20 }]
});`}
                </code>
              </div>
              
              <div className="text-sm text-gray-600">
                <strong>Fitur:</strong>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Highlight dan komentar out-of-the-box</li>
                  <li>Integrasi seamless dengan PDF.js</li>
                  <li>Perlu backend untuk simpan permanen</li>
                  <li>Open source dan aktif dikembangkan</li>
                </ul>
              </div>
            </div>
            
            <div>
              <div className="bg-green-50 p-4 rounded">
                <h4 className="font-medium text-green-800 mb-2">Simulasi pdf-annotate.js:</h4>
                <div className="bg-white border p-4 rounded">
                  <div className="text-sm text-gray-700 mb-3">
                    📄 Sample PDF Content with Annotations
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="relative">
                      <span className="bg-yellow-200 px-1">This text is highlighted</span>
                      <div className="absolute -right-2 -top-2 w-4 h-4 bg-blue-500 rounded-full text-white text-xs flex items-center justify-center">💬</div>
                    </div>
                    
                    <div className="text-gray-600">
                      Regular text without annotation.
                    </div>
                    
                    <div className="relative">
                      <span className="bg-green-200 px-1">Another highlighted section</span>
                      <div className="absolute -right-2 -top-2 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">!</div>
                    </div>
                    
                    <div className="border-l-4 border-blue-500 pl-3 bg-blue-50 py-2 mt-3">
                      <div className="text-xs text-blue-600 font-medium">Comment:</div>
                      <div className="text-sm text-blue-800">This section needs review</div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex gap-2">
                    <button className="px-2 py-1 bg-yellow-200 text-yellow-800 text-xs rounded">Highlight</button>
                    <button className="px-2 py-1 bg-blue-200 text-blue-800 text-xs rounded">Comment</button>
                    <button className="px-2 py-1 bg-red-200 text-red-800 text-xs rounded">Mark</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Library Information */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
            <Pen className="w-5 h-5 text-blue-600" />
            PDF.js + Canvas Overlay
          </h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Fleksibel untuk anotasi kustom</li>
            <li>• Implementasi manual untuk penyimpanan</li>
            <li>• Cocok untuk tanda tangan digital sederhana</li>
            <li>• Kontrol penuh atas rendering</li>
          </ul>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
            <Palette className="w-5 h-5 text-green-600" />
            pdf-annotate.js
          </h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Highlight dan komentar out-of-the-box</li>
            <li>• Integrasi dengan PDF.js</li>
            <li>• Perlu backend untuk simpan permanen</li>
            <li>• Open source dan aktif dikembangkan</li>
          </ul>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
            <Square className="w-5 h-5 text-purple-600" />
            Fabric.js + PDF.js
          </h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• UI gambar bebas yang kaya (demo di atas)</li>
            <li>• Shape, teks, dan tanda tangan</li>
            <li>• Sinkronisasi transformasi canvas</li>
            <li>• Export ke berbagai format</li>
          </ul>
        </div>
      </div>

      {/* Implementation Notes */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">Catatan Implementasi:</h4>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• <strong>PDF Real:</strong> Menggunakan file <code>25.04.6801_bab1.pdf</code> dengan PDF.js untuk rendering</p>
          <p>• <strong>Overlay Canvas:</strong> Fabric.js di atas PDF canvas untuk anotasi transparan</p>
          <p>• <strong>Multi-halaman:</strong> Navigasi antar halaman dengan anotasi per halaman</p>
          <p>• <strong>Penyimpanan:</strong> Export sebagai JSON (koordinat) atau PNG (visual) per halaman</p>
          <p>• <strong>Sinkronisasi:</strong> Perlu backend untuk menyimpan anotasi dan sinkronisasi antar pengguna</p>
          <p>• <strong>Performance:</strong> Canvas overlay lebih ringan daripada DOM manipulation untuk banyak anotasi</p>
        </div>
      </div>
    </div>
  );
};

export default AnnotationPDF;
