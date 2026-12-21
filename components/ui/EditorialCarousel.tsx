"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from './Button';
import { ArrowIcon } from './ArrowIcon';

export interface CarouselSlide {
  id: string;
  categoria: string;
  titulo: string;
  bajada?: string;
  fechaOmedio: string;
  imagen: string;
  logoMedio?: string;
  ctaText: string;
  link: string;
  isExternal?: boolean;
}

const slides: CarouselSlide[] = [
  {
    id: 'trayectoria-social',
    categoria: 'Trayectoria & Orígenes',
    titulo: 'Una trayectoria guiada por los sueños y el esfuerzo',
    bajada: 'Desde La Bajada en el interior de Santiago del Estero hasta la investigación académica y la formación política en Córdoba.',
    fechaOmedio: 'Trayectoria Cívica',
    imagen: '/linea-del-tiempo/01- Orígenes y Trayectoria social A.jpg',
    ctaText: 'Conocer mi historia',
    link: '/sobre-mi',
    isExternal: false,
  },
  {
    id: 'alfonsin-ilustrado',
    categoria: 'Ideas & Ensayos',
    titulo: 'Alfonsín, el ilustrado de la democracia argentina',
    bajada: 'Una reflexión desde la concepción kantiana de la ilustración para comprender el liderazgo en el retorno democrático.',
    fechaOmedio: 'Diario La Nación',
    imagen: '/imagenes-articulos/Alfonsin_Ilustrado_1.jpg',
    logoMedio: '/Logo_La_Nación.svg',
    ctaText: 'Leer ensayo',
    link: '/articulos/alfonsin-ilustrado-democracia',
    isExternal: false,
  },
  {
    id: 'actualidad-salta',
    categoria: 'Actualidad & Prensa',
    titulo: 'Alfonsín y la UCR: Alfio Acosta presenta su libro',
    bajada: 'Cobertura del diario El Tribuno de Salta sobre el debate político e institucional convocado en la presentación.',
    fechaOmedio: 'El Tribuno de Salta',
    imagen: '/imagenes-articulos/Alfonsin_Intelectuales_1.jpg',
    ctaText: 'Ver noticia en fuente',
    link: 'https://www.eltribuno.com/salta/2026-7-22-0-0-0-alfonsin-y-la-ucr-alfio-acosta-presenta-su-libro',
    isExternal: true,
  },
  {
    id: 'libro-unc',
    categoria: 'Obra Publicada',
    titulo: 'Raúl Alfonsín y los intelectuales',
    bajada: 'Investigación académica de casi cinco años sobre el liberalismo político y el histórico discurso de Parque Norte.',
    fechaOmedio: 'Editorial UNC y EUDEBA',
    imagen: '/Tapa_libro.jpg',
    ctaText: 'Descubrir el libro',
    link: '/libros',
    isExternal: false,
  }
];

export default function EditorialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-play slow rotation (8s), paused on hover/focus
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = slides[currentIndex];

  return (
    <section
      className="py-12 md:py-16 px-4 sm:px-6 relative z-20 border-y border-white/5 bg-gradient-to-b from-[#0A0A12] via-[#08080D] to-[#0A0A0E]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Contenidos destacados"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <span className="text-[#6A3FA0] font-bold uppercase tracking-[0.2em] text-xs block mb-1">
              Introducción a la Obra
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white tracking-tight">
              Pensamiento y Trayectoria
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Slide anterior"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-[#6A3FA0]/20 hover:border-[#6A3FA0]/50 flex items-center justify-center text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
            >
              <ArrowIcon direction="left" />
            </button>
            <span className="text-xs text-[#e5e4e2]/60 font-mono">
              {currentIndex + 1} / {slides.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Slide siguiente"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-[#6A3FA0]/20 hover:border-[#6A3FA0]/50 flex items-center justify-center text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>

        {/* Slide Display */}
        <div className="relative rounded-[2rem] md:rounded-[2.5rem] bg-[#0A0A0E]/80 border border-white/10 p-6 md:p-10 overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-500">
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12">

            {/* Slide Image */}
            <div className="w-full lg:w-5/12 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 shrink-0 group">
              <Image
                src={currentSlide.imagen}
                alt={currentSlide.titulo}
                fill
                className="object-cover object-top md:object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {/* Slide Details */}
            <div className="w-full lg:w-7/12 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <span className="px-3 py-1 rounded-full border border-[#6A3FA0]/40 bg-[#6A3FA0]/10 text-[#F2F4F7] text-[10px] uppercase tracking-widest font-bold">
                    {currentSlide.categoria}
                  </span>
                  <span className="text-xs text-[#e5e4e2]/50 font-light">
                    {currentSlide.fechaOmedio}
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl lg:text-4xl font-bold text-white mb-4 leading-snug">
                  {currentSlide.titulo}
                </h3>

                {currentSlide.bajada && (
                  <p className="text-[#e5e4e2]/75 text-sm sm:text-base font-light leading-relaxed mb-6 lg:mb-8 max-w-2xl">
                    {currentSlide.bajada}
                  </p>
                )}
              </div>

              <div>
                <Button
                  href={currentSlide.link}
                  target={currentSlide.isExternal ? "_blank" : undefined}
                  rel={currentSlide.isExternal ? "noopener noreferrer" : undefined}
                  variant="primary"
                  size="sm"
                  icon
                >
                  {currentSlide.ctaText}
                </Button>
              </div>
            </div>

          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir al slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'w-8 bg-[#6A3FA0]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
