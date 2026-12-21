import Image from 'next/image';
import Link from 'next/link';
import { Articulo } from '../../app/articulos/data';
import { Button } from './Button';

interface ArticleCardProps {
  articulo: Articulo;
}

function getMediaLogoConfig(medio: string | undefined): { src: string; className: string } | null {
  if (!medio) return null;
  const normalized = medio.toLowerCase().trim();

  if (normalized.includes('voz')) {
    return {
      src: '/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg',
      className: 'h-3 max-w-[65px] object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('perfil')) {
    return {
      src: '/Perfil_logo.svg',
      className: 'h-3.5 max-w-[70px] object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('nación') || normalized.includes('nacion')) {
    return {
      src: '/Logo_La_Nacion.svg',
      className: 'h-3.5 max-w-[80px] object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('clarín') || normalized.includes('clarin')) {
    return {
      src: '/Clarin_logo.svg',
      className: 'h-3.5 max-w-[75px] object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('infobae')) {
    return {
      src: '/Infobae_logo.svg',
      className: 'h-3.5 max-w-[75px] object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity',
    };
  }
  return null;
}

export function ArticleCard({ articulo }: ArticleCardProps) {
  const imageSrc = articulo.bannerImages?.[0] || '/imagenes-articulos/Alfonsin_Intelectuales_1.jpg';
  const objectPosClass = articulo.objectPosition || 'object-center';
  const fitClass = articulo.imageFit === 'contain' ? 'object-contain bg-[#050508]' : 'object-cover';
  const logoConfig = getMediaLogoConfig(articulo.medio);

  return (
    <div className="group bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] h-full flex flex-col hover:border-[#6A3FA0]/40 hover:bg-[#110524]/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden">
      {/* Image Cover Header */}
      <Link href={`/articulos/${articulo.id}`} className="relative aspect-[16/9] w-full bg-[#110524] overflow-hidden border-b border-white/5 block">
        <Image
          src={imageSrc}
          alt={articulo.titulo}
          fill
          className={`${fitClass} ${objectPosClass} group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full border border-white/15 bg-black/70 backdrop-blur-md text-[#F2F4F7] text-[10px] uppercase tracking-widest font-bold">
            {articulo.categoria}
          </span>
        </div>
      </Link>

      {/* Body Content */}
      <div className="p-8 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#e5e4e2]/40 font-light mb-3">
            <span>{articulo.fecha}</span>
            <span>{articulo.tiempo}</span>
          </div>

          <Link href={`/articulos/${articulo.id}`}>
            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#F2F4F7] transition-colors leading-snug line-clamp-3">
              {articulo.titulo}
            </h3>
          </Link>

          <p className="text-[#e5e4e2]/60 font-light leading-relaxed text-sm line-clamp-3 mb-6">
            {articulo.extracto}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
          <div className="flex items-center gap-2">
            {logoConfig ? (
              <img
                src={logoConfig.src}
                alt={`Logo de ${articulo.medio}`}
                className={logoConfig.className}
              />
            ) : articulo.medio ? (
              <span className="text-xs text-[#6A3FA0]/80 font-bold uppercase tracking-wider">{articulo.medio}</span>
            ) : (
              <span className="text-xs text-[#e5e4e2]/40 font-light">Alfio Acosta</span>
            )}
          </div>

          <Button href={`/articulos/${articulo.id}`} variant="primary" size="sm" icon>
            Leer artículo
          </Button>
        </div>
      </div>
    </div>
  );
}
