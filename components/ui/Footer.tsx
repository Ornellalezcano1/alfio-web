import Image from 'next/image';
import Link from 'next/link';

interface FooterProps {
  theme?: 'dark' | 'light';
  logoSrc?: string;
}

export default function Footer({ theme = 'dark', logoSrc }: FooterProps) {
  const isLight = theme === 'light';
  const finalLogoSrc = logoSrc || "/Logo_Footer.png";

  return (
    <footer className={`${
      isLight 
        ? 'bg-[#F9F9FB] border-black/10 text-black/60' 
        : 'bg-[#050508] border-white/5 text-[#e5e4e2]/55'
    } border-t pt-24 pb-12 text-sm relative z-10 transition-colors duration-500`}>
      
      {/* Decorative top ambient light in dark mode */}
      {!isLight && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-[#8b5cf6]/30 to-transparent pointer-events-none"></div>
      )}

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        
        {/* Brand Column (spans 2 columns on desktop) */}
        <div className="col-span-1 md:col-span-2 flex flex-col items-start text-left">
          <Link href="/" className="relative h-16 w-[240px] md:w-[300px] block mb-6 -ml-3 md:-ml-4">
            <Image 
              src={finalLogoSrc} 
              alt="Alfio Acosta Logo" 
              fill 
              className="object-contain object-left opacity-95 hover:opacity-100 transition-opacity duration-300"
              sizes="(max-width: 768px) 240px, 300px"
            />
          </Link>
          <p className={`font-light max-w-sm mb-6 leading-relaxed text-sm ${
            isLight ? 'text-black/70' : 'text-[#e5e4e2]/70'
          }`}>
            Articulando el análisis profundo de la democracia con decisiones políticas concretas para liderar la transformación en la gestión pública moderna.
          </p>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="font-bold uppercase tracking-[0.2em] text-[#8b5cf6] text-xs mb-6 font-sans">
            Navegación
          </h4>
          <ul className={`space-y-3.5 font-light text-base ${
            isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'
          }`}>
            <li>
              <Link href="/" className="hover:text-[#8b5cf6] transition-colors duration-300 block">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/sobre-mi" className="hover:text-[#8b5cf6] transition-colors duration-300 block">
                Sobre Mí
              </Link>
            </li>
            <li>
              <Link href="/articulos" className="hover:text-[#8b5cf6] transition-colors duration-300 block">
                Artículos
              </Link>
            </li>
            <li>
              <Link href="/noticias" className="hover:text-[#8b5cf6] transition-colors duration-300 block">
                Noticias
              </Link>
            </li>
            <li>
              <Link href="/libros" className="hover:text-[#8b5cf6] transition-colors duration-300 block">
                El Libro
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-[#8b5cf6] transition-colors duration-300 block">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        {/* Social / Connect Column */}
        <div>
          <h4 className="font-bold uppercase tracking-[0.2em] text-[#8b5cf6] text-xs mb-6 font-sans">
            Conecta
          </h4>
          <ul className={`space-y-3.5 font-light text-base ${
            isLight ? 'text-black/80' : 'text-[#e5e4e2]/70'
          }`}>
            <li>
              <a 
                href="https://linkedin.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#8b5cf6] transition-colors duration-300 flex items-center gap-2.5"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a 
                href="https://instagram.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#8b5cf6] transition-colors duration-300 flex items-center gap-2.5"
              >
                Instagram
              </a>
            </li>
            <li>
              <a 
                href="https://www.youtube.com/@alfioacosta" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#8b5cf6] transition-colors duration-300 flex items-center gap-2.5"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom copyright area */}
      <div className={`max-w-7xl mx-auto px-6 border-t ${
        isLight ? 'border-black/5' : 'border-white/5'
      } pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light tracking-wide ${
        isLight ? 'text-black/50' : 'text-[#e5e4e2]/40'
      }`}>
        <p>© 2026 Alfio Acosta. Todos los derechos reservados. Córdoba, Argentina.</p>
        <p className="flex items-center gap-1.5">
          <span>Pensamiento & Democracia</span>
        </p>
      </div>
    </footer>
  );
}
