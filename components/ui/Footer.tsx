import Image from 'next/image';
import Link from 'next/link';

interface FooterProps {
  theme?: 'dark' | 'light';
}

export default function Footer({ theme = 'dark' }: FooterProps) {
  const isLight = theme === 'light';
  const finalLogoSrc = isLight ? "/logo-header-oscuro.png" : "/logo-header-claro.png";

  return (
    <footer className={`${isLight
        ? 'bg-[#F2F4F7] border-black/10 text-black/80'
        : 'bg-[#050508] border-white/5 text-[#e5e4e2]/55'
      } border-t pt-14 pb-10 text-sm relative z-10 transition-colors duration-500 overflow-hidden`}>

      {/* Decorative top ambient light and subtle connection line in dark mode */}
      {!isLight && (
        <>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-[#6A3FA0]/40 to-transparent pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#6A3FA0]/10 rounded-full blur-[120px] pointer-events-none"></div>
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-14 relative z-10">

        {/* Brand Column (spans 2 columns on desktop) */}
        <div className="col-span-1 md:col-span-2 flex flex-col items-start text-left">
          <Link href="/" className="relative h-14 w-[220px] md:w-[280px] block mb-4 -ml-2">
            <Image
              src={finalLogoSrc}
              alt="Alfio Acosta Logo"
              fill
              className="object-contain object-left opacity-95 hover:opacity-100 transition-opacity duration-300"
              sizes="(max-width: 768px) 220px, 280px"
            />
          </Link>
          <p className={`font-light max-w-sm mb-4 leading-relaxed text-sm ${isLight ? 'text-black/70' : 'text-[#e5e4e2]/70'
            }`}>
            Articulando el análisis profundo de la democracia con decisiones políticas concretas para intervenir en el debate público y la gestión pública moderna.
          </p>
          <div className="space-y-2 mb-4">
            <a href="mailto:alfiogacosta@gmail.com" className={`text-xs font-medium hover:underline flex items-center gap-2 ${isLight ? 'text-black' : 'text-[#9C86C8]'}`}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span>alfiogacosta@gmail.com</span>
            </a>
            <a href="mailto:alfioacosta@mi.unc.edu.ar" className={`text-xs font-medium hover:underline flex items-center gap-2 ${isLight ? 'text-black' : 'text-[#9C86C8]'}`}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span>alfioacosta@mi.unc.edu.ar</span>
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="font-bold uppercase tracking-[0.2em] text-[#6A3FA0] text-xs mb-5 font-sans">
            Navegación
          </h4>
          <ul className={`space-y-2.5 font-light text-sm ${isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'
            }`}>
            <li>
              <Link href="/" className="hover:text-[#6A3FA0] transition-colors duration-300 block">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/sobre-mi" className="hover:text-[#6A3FA0] transition-colors duration-300 block">
                Sobre mí
              </Link>
            </li>
            <li>
              <Link href="/articulos" className="hover:text-[#6A3FA0] transition-colors duration-300 block">
                Artículos
              </Link>
            </li>
            <li>
              <Link href="/noticias" className="hover:text-[#6A3FA0] transition-colors duration-300 block">
                Noticias
              </Link>
            </li>
            <li>
              <Link href="/libros" className="hover:text-[#6A3FA0] transition-colors duration-300 block">
                Libros
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-[#6A3FA0] transition-colors duration-300 block">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        {/* Social / Connect Column */}
        <div>
          <h4 className="font-bold uppercase tracking-[0.2em] text-[#6A3FA0] text-xs mb-5 font-sans">
            Redes Sociales
          </h4>
          <ul className={`space-y-3 font-light text-sm ${isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'
            }`}>
            <li>
              <a
                href="https://www.youtube.com/@alfioacosta"
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors duration-300 flex items-center gap-2.5 group ${isLight ? 'text-black hover:text-[#6A3FA0]' : 'hover:text-[#9C86C8]'}`}
              >
                <svg className={`w-5 h-5 group-hover:scale-110 transition-transform ${isLight ? 'text-black' : 'text-[#9C86C8]'}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>YouTube</span>
              </a>
            </li>
            <li>
              <a
                href="https://ar.linkedin.com/in/alfio-germ%C3%A1n-acosta-aa93a0115"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 select-none ${isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'}`}
              >
                <svg className={`w-4 h-4 ${isLight ? 'text-black' : 'text-[#9C86C8]'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
                <span>LinkedIn</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/alfioacostaa/"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 select-none ${isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'}`}
              >
                <svg className={`w-4 h-4 ${isLight ? 'text-black' : 'text-[#9C86C8]'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                <span>Instagram</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/alfioacosta"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 select-none ${isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'}`}
              >
                <svg className={`w-4 h-4 ${isLight ? 'text-black' : 'text-[#9C86C8]'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                <span>Facebook</span>
              </a>
            </li>
            <li>
              <a
                href="https://x.com/alfioacosta"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 select-none ${isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'}`}
              >
                <svg className={`w-4 h-4 ${isLight ? 'text-black' : 'text-[#9C86C8]'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                <span>X</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom copyright area */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 border-t ${isLight ? 'border-black/5' : 'border-white/5'
        } pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light tracking-wide ${isLight ? 'text-black/70' : 'text-[#e5e4e2]/40'
        }`}>
        <p>© 2026 Alfio Acosta. Todos los derechos reservados. Córdoba, Argentina.</p>
        <p className="hidden md:flex items-center gap-1.5">
          <span>Ideas que inspiran la acción política</span>
        </p>
      </div>
    </footer>
  );
}
