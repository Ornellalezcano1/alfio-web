import Image from 'next/image';
import Link from 'next/link';

interface HeaderProps {
  theme?: 'dark' | 'light';
}

export default function Header({ theme = 'dark' }: HeaderProps) {
  const isLight = theme === 'light';

  return (
    <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b h-20 flex items-center transition-colors duration-500 ${isLight ? 'bg-white/90 border-black/10 shadow-sm' : 'bg-[#0B0C10]/80 border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center h-full">
        
        {/* Contenedor optimizado para máxima visibilidad del logo */}
        <Link href="/" className="relative h-full w-[450px] flex items-center overflow-visible">
          <Image 
            src={isLight ? "/Horizontal_Monocromo_Negro_Transparente.png" : "/Horizontal_Principal_Transparente.png"} 
            alt="Alfio Acosta Logo" 
            fill 
            className="object-contain object-left scale-[1.35] origin-left transition-all duration-500" 
            priority
          />
        </Link>

        {/* Navegación - Manteniendo el contraste con el logo imponente */}
        <div className={`hidden md:flex space-x-8 font-medium text-sm tracking-wide transition-colors duration-500 ${isLight ? 'text-black/70' : 'text-[#e5e4e2]/90'}`}>
          <Link href="/sobre-mi" className="hover:text-[#8b5cf6] transition-colors">
            Sobre mí
          </Link>
          <Link href="/articulos" className="hover:text-[#8b5cf6] transition-colors">
            Artículos
          </Link>
          <Link href="/noticias" className="hover:text-[#8b5cf6] transition-colors">
            Noticias
          </Link>
          <Link href="/libros" className="hover:text-[#8b5cf6] transition-colors">
            Libros
          </Link>
          <Link href="/contacto" className="hover:text-[#8b5cf6] transition-colors">
            Contacto
          </Link>
        </div>
      </div>
    </nav>
  );
}