export const libraryInfo = {
  // A. Viewer Libraries
  iframe: {
    license: 'Free (Browser Native)',
    pros: [
      'Tidak perlu library tambahan',
      'Setup sangat mudah',
      'Dukungan browser built-in',
      'Performa ringan'
    ],
    cons: [
      'Kontrol UI terbatas',
      'Bergantung pada browser user',
      'Tidak ada customization',
      'Fitur berbeda per browser'
    ],
    realCases: [
      'Prototype cepat aplikasi web',
      'Embed dokumen di website company profile',
      'Preview PDF di admin panel sederhana',
      'Dokumentasi online yang simple'
    ]
  },
  
  embed: {
    license: 'Free (Browser Native)',
    pros: [
      'Alternatif iframe dengan kontrol MIME',
      'Fallback handling lebih baik',
      'Semantic HTML yang jelas',
      'Cross-browser compatibility'
    ],
    cons: [
      'Plugin dependency di browser lama',
      'Kontrol terbatas seperti iframe',
      'Tidak ada API JavaScript',
      'Styling terbatas'
    ],
    realCases: [
      'Legacy system yang butuh fallback',
      'Embed PDF di CMS seperti WordPress',
      'Aplikasi intranet perusahaan',
      'Portal dokumen internal'
    ]
  },

  googleDocs: {
    license: 'Free (Google Service)',
    pros: [
      'Tidak perlu hosting PDF',
      'UI yang familiar untuk user',
      'Mendukung berbagai format dokumen',
      'Responsive dan mobile-friendly'
    ],
    cons: [
      'Butuh internet connection',
      'File harus publicly accessible',
      'Dependency pada Google service',
      'Privacy concerns untuk dokumen sensitif'
    ],
    realCases: [
      'Sharing dokumen publik di website',
      'Portfolio online dengan CV/resume',
      'Dokumentasi open source project',
      'Educational content platform'
    ]
  },

  reactPDF: {
    license: 'MIT License (Free)',
    pros: [
      'Integrasi seamless dengan React',
      'Plugin ecosystem yang kaya',
      'TypeScript support',
      'Active community dan maintenance'
    ],
    cons: [
      'Bundle size cukup besar',
      'Learning curve untuk pemula',
      'Perlu setup webpack configuration',
      'Performance issues pada PDF besar'
    ],
    realCases: [
      'Dashboard admin dengan preview dokumen',
      'E-learning platform dengan materi PDF',
      'Document management system',
      'Invoice viewer di aplikasi accounting'
    ]
  },

  pdfjs: {
    license: 'Apache 2.0 (Free)',
    pros: [
      'Kontrol penuh atas rendering',
      'Performa excellent',
      'Customization tanpa batas',
      'Mozilla backing dan long-term support'
    ],
    cons: [
      'Setup complexity tinggi',
      'Butuh deep understanding PDF format',
      'Manual handling untuk semua fitur',
      'Development time lebih lama'
    ],
    realCases: [
      'Enterprise document viewer',
      'Custom PDF editor aplikasi',
      'High-security document system',
      'Specialized industry applications'
    ]
  },

  pdfObject: {
    license: 'MIT License (Free)',
    pros: [
      'Automatic fallback detection',
      'Lightweight library (< 5KB)',
      'Simple API',
      'Cross-browser compatibility'
    ],
    cons: [
      'Limited customization options',
      'Tidak ada advanced features',
      'Bergantung pada browser PDF support',
      'Minimal documentation'
    ],
    realCases: [
      'Corporate website dengan brochure PDF',
      'Real estate listing dengan floor plans',
      'Restaurant menu online',
      'Product catalog e-commerce'
    ]
  },

  // B. Annotation Libraries
  fabricjs: {
    license: 'MIT License (Free)',
    pros: [
      'Rich canvas manipulation',
      'Extensive drawing tools',
      'Good performance untuk complex graphics',
      'Active development'
    ],
    cons: [
      'Bundle size besar',
      'Learning curve steep',
      'Memory usage tinggi',
      'Mobile touch handling tricky'
    ],
    realCases: [
      'Digital signature aplikasi',
      'Architectural drawing markup',
      'Medical image annotation',
      'Legal document review system'
    ]
  },

  pdfAnnotate: {
    license: 'MIT License (Free)',
    pros: [
      'Purpose-built untuk PDF annotation',
      'Integrasi mudah dengan PDF.js',
      'Lightweight dan focused',
      'Good documentation'
    ],
    cons: [
      'Limited drawing tools',
      'Butuh backend untuk persistence',
      'Community support terbatas',
      'Customization options minimal'
    ],
    realCases: [
      'Document review workflow',
      'Student assignment grading',
      'Contract markup dan approval',
      'Research paper collaboration'
    ]
  },

  // C. Editing Libraries
  pdftron: {
    license: 'Commercial ($$$)',
    pros: [
      'Enterprise-grade features',
      'Excellent support dan documentation',
      'Real-time collaboration',
      'Comprehensive API'
    ],
    cons: [
      'Expensive licensing',
      'Vendor lock-in',
      'Large bundle size',
      'Overkill untuk simple use cases'
    ],
    realCases: [
      'Enterprise document management',
      'Legal case management system',
      'Healthcare record systems',
      'Financial document processing'
    ]
  },

  pdfjsExpress: {
    license: 'Freemium (Free tier + Paid)',
    pros: [
      'Free tier untuk development',
      'Modern UI out-of-the-box',
      'Good balance fitur vs complexity',
      'Regular updates'
    ],
    cons: [
      'Limited features di free tier',
      'Upgrade pressure untuk production',
      'Dependency pada vendor',
      'Customization terbatas'
    ],
    realCases: [
      'Startup MVP dengan document features',
      'Small business invoice system',
      'Educational platform prototype',
      'SME document workflow'
    ]
  },

  pspdfkit: {
    license: 'Commercial ($$$)',
    pros: [
      'Modern UX dan performance',
      'Real-time collaboration excellent',
      'Mobile-first design',
      'Strong security features'
    ],
    cons: [
      'Premium pricing',
      'Vendor dependency',
      'Learning curve untuk advanced features',
      'Overkill untuk basic needs'
    ],
    realCases: [
      'Modern SaaS document platform',
      'Mobile-first document apps',
      'Collaborative editing platform',
      'High-security document systems'
    ]
  },

  pdfLib: {
    license: 'MIT License (Free)',
    pros: [
      'Programmatic PDF manipulation',
      'Works di browser dan Node.js',
      'No UI dependency',
      'Excellent untuk automation'
    ],
    cons: [
      'No built-in viewer',
      'Butuh separate UI implementation',
      'Learning curve untuk PDF structure',
      'Limited visual editing'
    ],
    realCases: [
      'Automated form filling',
      'Certificate generation system',
      'Report generation dengan template',
      'PDF merging dan splitting service'
    ]
  },

  jsPDF: {
    license: 'MIT License (Free)',
    pros: [
      'Client-side PDF generation',
      'Large community dan plugins',
      'Easy untuk simple documents',
      'Good documentation'
    ],
    cons: [
      'Limited untuk complex layouts',
      'Performance issues dengan large docs',
      'Tidak cocok untuk editing existing PDF',
      'Font handling kompleks'
    ],
    realCases: [
      'Invoice generation di e-commerce',
      'Report export dari dashboard',
      'Certificate printing system',
      'Receipt generation di POS'
    ]
  },

  // D. Server-side Libraries
  pdfkit: {
    license: 'MIT License (Free)',
    pros: [
      'Server-side PDF generation',
      'Streaming support',
      'Programmatic control',
      'Good untuk dynamic content'
    ],
    cons: [
      'Node.js only',
      'No browser support',
      'Learning curve untuk complex layouts',
      'Limited pre-built templates'
    ],
    realCases: [
      'Server-generated reports',
      'Automated invoice system',
      'Certificate generation service',
      'Dynamic document creation API'
    ]
  },

  // E. Supporting Libraries
  html2canvas: {
    license: 'MIT License (Free)',
    pros: [
      'Screenshot HTML elements',
      'Client-side processing',
      'Good browser support',
      'Easy integration'
    ],
    cons: [
      'CSS rendering limitations',
      'Performance issues dengan complex DOM',
      'Cross-origin restrictions',
      'Quality depends on browser'
    ],
    realCases: [
      'Export dashboard sebagai image',
      'Screenshot untuk bug reports',
      'Social media sharing previews',
      'Print-friendly document export'
    ]
  },

  fileSaver: {
    license: 'MIT License (Free)',
    pros: [
      'Simple file download API',
      'Cross-browser compatibility',
      'Lightweight',
      'Reliable'
    ],
    cons: [
      'Browser security restrictions',
      'Limited customization',
      'No progress indication',
      'File size limitations'
    ],
    realCases: [
      'Export data dari aplikasi',
      'Download generated reports',
      'Backup user data',
      'File export dari web editor'
    ]
  }
};
