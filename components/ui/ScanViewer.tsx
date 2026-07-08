"use client";

import { useState } from 'react';

interface ScanViewerProps {
  scanPdfFilename?: string;
  scanImages?: string[];
  medio?: string;
  fecha?: string;
}

export default function ScanViewer({ scanPdfFilename, scanImages, medio, fecha }: ScanViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Consolidate list of items to display in the viewer
  const items: { type: 'pdf' | 'image'; path: string }[] = [];

  if (scanImages && scanImages.length > 0) {
    scanImages.forEach((img) => {
      if (img.toLowerCase().endsWith('.pdf')) {
        items.push({ type: 'pdf', path: img });
      } else {
        items.push({ type: 'image', path: img });
      }
    });
  } else if (scanPdfFilename) {
    items.push({ type: 'pdf', path: `/articulos-pdf/${encodeURIComponent(scanPdfFilename)}` });
  }

  // If there are no scans, do not render anything
  if (items.length === 0) return null;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  return (
    <div className="w-full mb-12 border border-[#e5e7eb] rounded-3xl overflow-hidden bg-white shadow-sm transition-all duration-300">
      
      {/* Header card / Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 md:p-8 bg-[#f8f9fa] hover:bg-[#f3f4f6] text-left transition-colors focus:outline-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#8b5cf6]/10 flex items-center justify-center text-[#8b5cf6]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1a1a1a] uppercase tracking-wider">
              Ver Escaneo del Diario Impreso
            </h3>
            <p className="text-xs text-[#6b7280] font-light mt-1">
              {medio ? `${medio} • ` : ''}{fecha ? `${fecha} • ` : ''}
              {items.length === 1 ? '1 archivo adjunto' : `${items.length} páginas/recortes`}
            </p>
          </div>
        </div>
        
        <div className={`w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#4a4a4a] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#8b5cf6] border-[#8b5cf6] text-white' : 'bg-white'}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Collapsible content area */}
      {isOpen && (
        <div className="border-t border-[#e5e7eb] p-6 bg-[#fafafa]">
          {items.length > 1 ? (
            /* Multi-item carousel representation */
            <div className="relative">
              <div className="w-full aspect-[4/3] max-h-[600px] bg-black rounded-2xl overflow-hidden relative flex items-center justify-center border border-[#e5e7eb]">
                {items[currentIndex].type === 'pdf' ? (
                  <iframe
                    src={items[currentIndex].path}
                    className="w-full h-full border-0"
                    title={`Página de escaneo ${currentIndex + 1}`}
                  />
                ) : (
                  <img
                    src={items[currentIndex].path}
                    alt={`Página de escaneo ${currentIndex + 1}`}
                    className="max-w-full max-h-full object-contain"
                  />
                )}

                {/* Left arrow */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors shadow-md z-20 focus:outline-none"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Right arrow */}
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors shadow-md z-20 focus:outline-none"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Slider Dots */}
              <div className="flex justify-center gap-2 mt-4">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${idx === currentIndex ? 'bg-[#8b5cf6] w-6' : 'bg-[#e5e7eb] hover:bg-[#cbd5e1]'}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Single item (pdf or image) viewer */
            <div className="w-full aspect-[4/3] md:h-[650px] rounded-2xl overflow-hidden border border-[#e5e7eb] shadow-inner bg-white">
              {items[0].type === 'pdf' ? (
                <iframe
                  src={items[0].path}
                  className="w-full h-full border-0"
                  title="Escaneo completo del diario"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-black">
                  <img
                    src={items[0].path}
                    alt="Escaneo del diario"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
            </div>
          )}

          {/* Close button inside expanded view */}
          <div className="flex justify-end mt-4">
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs font-bold uppercase tracking-wider text-[#6b7280] hover:text-[#8b5cf6] transition-colors flex items-center gap-1.5 py-2 px-4 rounded-lg bg-white border border-[#e5e7eb] shadow-sm"
            >
              Ocultar escaneo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
