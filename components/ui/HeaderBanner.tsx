"use client";

import { useState, useEffect } from 'react';

interface HeaderBannerProps {
  bannerImages?: string[];
  titulo: string;
  categoria: string;
  fecha: string;
  objectPosition?: string;
  imageFit?: 'cover' | 'contain';
}

export default function HeaderBanner({
  bannerImages = [],
  titulo,
  categoria,
  fecha,
  objectPosition = 'object-center',
  imageFit = 'cover'
}: HeaderBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const hasMultiple = bannerImages.length > 1;
  const hasOne = bannerImages.length === 1;
  const fitClass = imageFit === 'contain' ? 'object-contain bg-[#050508]' : 'object-cover';

  // Auto-play timer for slideshow ("After Delay" effect)
  useEffect(() => {
    if (!hasMultiple) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % bannerImages.length);
    }, 4000); // 4 seconds delay

    return () => clearInterval(interval);
  }, [hasMultiple, bannerImages.length]);

  return (
    <div className="relative w-full aspect-[21/9] rounded-3xl border border-[#e5e7eb] overflow-hidden mb-12 shadow-sm bg-gradient-to-br from-[#110524] via-[#6A3FA0]/20 to-[#0A0A0E]">

      {/* 1. Multiple Images - Slideshow with opacity cross-fade */}
      {hasMultiple && (
        <>
          <div className="absolute inset-0 w-full h-full">
            {bannerImages.map((imgSrc, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              >
                <img
                  src={imgSrc}
                  alt={`${titulo} - Imagen ${index + 1}`}
                  className={`w-full h-full ${fitClass} ${objectPosition}`}
                />
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 right-8 flex gap-2 z-20">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-350 focus:outline-none ${index === activeIndex ? 'bg-[#6A3FA0] w-6' : 'bg-white/40 hover:bg-white/60'}`}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* 2. Single Image - Static visual */}
      {hasOne && (
        <div className="absolute inset-0 w-full h-full">
          <img
            src={bannerImages[0]}
            alt={titulo}
            className={`w-full h-full ${fitClass} ${objectPosition}`}
          />
        </div>
      )}

      {/* 3. Empty Assets - Premium gradient placeholder */}
      {(!bannerImages || bannerImages.length === 0) && (
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#6A3FA0]/10 to-transparent">
          <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-[2px]"></div>
          <div className="absolute right-10 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white/5 bg-gradient-to-tr from-[#6A3FA0]/5 to-transparent blur-sm pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl">
            <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-[#6A3FA0] bg-[#6A3FA0]/10 px-4 py-1.5 rounded-full border border-[#6A3FA0]/20">
              {categoria}
            </span>
            <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-wider mt-4">{fecha}</p>
          </div>
        </div>
      )}

      {/* Gradient Dark Overlay (Unified theme overlay for images to maintain text contrast and premium feel) */}
    </div>
  );
}
