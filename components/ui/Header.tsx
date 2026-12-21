"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HeaderProps {
  theme?: 'dark' | 'light';
}

export default function Header({ theme = 'dark' }: HeaderProps) {
  const isLight = theme === 'light';
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  // Handle Escape key and body scroll lock while preserving previous overflow
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    buttonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      } else if (event.key === 'Tab' && panelRef.current) {
        const items = [
          ...(buttonRef.current ? [buttonRef.current] : []),
          ...Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')),
        ];
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const navLinks = [
    { href: '/sobre-mi', label: 'Sobre mí' },
    { href: '/articulos', label: 'Artículos' },
    { href: '/noticias', label: 'Noticias' },
    { href: '/libros', label: 'Libros' },
    { href: '/contacto', label: 'Contacto' },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] h-20 flex items-center border-b transition-colors duration-500 ${isLight ? 'bg-white/90 border-black/10 shadow-sm' : 'bg-[#0B0C10]/90 border-white/10'}`}
        style={{ WebkitBackdropFilter: 'blur(12px)' }}
      >
        <nav
          className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 relative"
          aria-label="Navegación principal"
        >
          {/* Logo */}
          <Link
            href="/"
            className="relative h-16 w-[200px] sm:w-[240px] md:w-[360px] max-w-[65%] flex items-center shrink-0 pointer-events-auto cursor-pointer"
            aria-label="Ir al inicio - Alfio Acosta"
          >
            <Image
              src={isLight ? "/logo-header-oscuro.png" : "/logo-header-claro.png"}
              alt="Alfio Acosta Logo"
              fill
              className={`object-contain object-left origin-left transition-all duration-300 ${isLight ? 'scale-[0.48] md:scale-[0.55]' : 'scale-[0.8] md:scale-[0.9]'}`}
              priority
            />
          </Link>

          {/* Navegación Desktop */}
          <div className="hidden md:flex items-center space-x-8 font-medium text-sm tracking-wide">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C86C8] rounded-sm bg-transparent border-0 shadow-none ${isActive
                    ? isLight ? 'text-[#6A3FA0] font-semibold' : 'text-[#9C86C8] font-semibold'
                    : isLight
                      ? 'text-black/80 hover:text-[#6A3FA0]'
                      : 'text-[#e5e4e2]/90 hover:text-[#9C86C8]'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Botón Menú Hamburguesa Mobile */}
          <button
            ref={buttonRef}
            id="mobile-menu-button"
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className={`md:hidden relative z-30 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#9C86C8] pointer-events-auto cursor-pointer select-none shrink-0 ${isLight
              ? 'border-black/20 text-black bg-white/90'
              : 'border-white/20 text-white bg-[#0A0A0E]/90'
              }`}
            style={{ touchAction: 'manipulation' }}
          >
            <div className="w-5 h-4 flex flex-col justify-between items-center relative pointer-events-none">
              <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 transform origin-center ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 transform origin-center ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </div>
          </button>
        </nav>
      </header>

      {/* Overlay y Drawer como Hermanos del Header */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => closeMenu()}
            className="fixed inset-x-0 bottom-0 top-20 z-[90] bg-black/70 backdrop-blur-sm md:hidden pointer-events-auto cursor-pointer"
          />

          <aside
            ref={panelRef}
            id="mobile-navigation"
            role="navigation"
            aria-label="Navegación mobile"
            className="fixed bottom-0 right-0 top-20 z-[110] flex w-3/4 max-w-xs flex-col overflow-y-auto border-l border-white/10 bg-[#0A0A0E] p-6 shadow-2xl md:hidden pointer-events-auto"
          >
            <div>
              <div className="mb-8 border-b border-white/10 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9C86C8]">
                  Navegación
                </span>
              </div>

              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => closeMenu(false)}
                      className={`font-heading text-lg sm:text-xl transition-colors py-2.5 flex items-center justify-between border-b border-white/5 cursor-pointer select-none ${isActive
                        ? 'text-[#9C86C8] font-bold'
                        : 'text-white/80 hover:text-[#9C86C8]'
                        }`}
                      style={{ touchAction: 'manipulation' }}
                    >
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

          </aside>
        </>
      )}
    </>
  );
}
