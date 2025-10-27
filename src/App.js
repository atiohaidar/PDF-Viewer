import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';

// Import all components
import ViewerPDF from './components/A_ViewerPDF_New';
import AnnotationPDF from './components/B_AnnotationPDF';
import EditPDF from './components/C_EditPDF';
import ServerSidePDF from './components/D_ServerSidePDF';
import LibraryPendukung from './components/E_LibraryPendukung';

function App() {
  const [activeSection, setActiveSection] = useState('A');
  const [expandedSections, setExpandedSections] = useState({
    A: true,
    B: false,
    C: false,
    D: false,
    E: false
  });

  const sections = [
    {
      id: 'A',
      title: 'A. Hanya Menampilkan PDF (Viewer)',
      description: 'Opsi untuk embed atau menampilkan PDF tanpa kemampuan edit',
      component: ViewerPDF,
      color: 'blue',
      icon: '👁️'
    },
    {
      id: 'B',
      title: 'B. Menampilkan + Anotasi Sederhana',
      description: 'Tambahkan highlight, komentar, atau coretan di atas tampilan PDF',
      component: AnnotationPDF,
      color: 'orange',
      icon: '✏️'
    },
    {
      id: 'C',
      title: 'C. Menampilkan + Mengedit Isi PDF',
      description: 'Solusi lengkap untuk edit teks, gambar, form, dan tanda tangan',
      component: EditPDF,
      color: 'purple',
      icon: '✂️'
    },
    {
      id: 'D',
      title: 'D. Server-side PDF Processing',
      description: 'Tools untuk memproses PDF di backend atau generate PDF dinamis',
      component: ServerSidePDF,
      color: 'green',
      icon: '🖥️'
    },
    {
      id: 'E',
      title: 'E. Library Frontend Pendukung',
      description: 'Library yang dapat dikombinasikan dengan viewer/editor',
      component: LibraryPendukung,
      color: 'indigo',
      icon: '🔧'
    }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const setActiveAndExpand = (sectionId) => {
    setActiveSection(sectionId);
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: true
    }));
  };

  const getColorClasses = (color, isActive = false) => {
    const colors = {
      blue: isActive ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100',
      orange: isActive ? 'bg-orange-600 text-white' : 'bg-orange-50 text-orange-700 hover:bg-orange-100',
      purple: isActive ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-700 hover:bg-purple-100',
      green: isActive ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100',
      indigo: isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                React PDF Viewer Comparison
              </h1>
              <p className="text-gray-600 mt-1">
                Implementasi lengkap semua paket PDF viewer berdasarkan{' '}
                <span className="font-medium">sumber.md</span> dengan file{' '}
                <span className="font-medium">25.04.6801_bab1.pdf</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="flex flex-wrap border-b">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                  activeSection === section.id
                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg">{section.icon}</span>
                <div className="text-left">
                  <div className="font-semibold">{section.title}</div>
                  <div className="text-xs text-gray-500 hidden sm:block">
                    {section.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {sections.map((section) => {
            const Component = section.component;
            return (
              <div
                key={section.id}
                className={activeSection === section.id ? 'block' : 'hidden'}
              >
                <Component />
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              Dibuat dengan React.js untuk membandingkan berbagai paket PDF viewer dan editor
            </p>
            <p className="text-sm">
              Berdasarkan dokumentasi <strong>sumber.md</strong> • 
              Menggunakan file <strong>25.04.6801_bab1.pdf</strong> • 
              Implementasi dari bawah ke atas (E → A)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
