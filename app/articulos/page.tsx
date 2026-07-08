import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Button } from '../../components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';
import { articulosData } from './data';

function getMediaLogo(medio: string | undefined): string | null {
  if (!medio) return null;
  const normalized = medio.toLowerCase().trim();
  if (normalized.includes('voz')) {
    return '/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg';
  }
  if (normalized.includes('perfil')) {
    return '/Perfil_logo.svg';
  }
  if (normalized.includes('nación') || normalized.includes('nacion')) {
    return '/Logo_La_Nación.svg';
  }
  if (normalized.includes('clarín') || normalized.includes('clarin')) {
    return '/Clarín_logo.svg';
  }
  if (normalized.includes('infobae')) {
    return '/Infobae_logo.svg';
  }
  return null;
}

export default function Articulos() {
  const periodisticos = articulosData.filter(a => a.categoria === 'Artículos periodísticos');
  const entrevistas = articulosData.filter(a => a.categoria === 'Entrevistas');
  const medios = articulosData.filter(a => a.categoria === 'Participación en medios');

  const renderArticleGrid = (articulos: typeof articulosData) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articulos.map((art) => (
        <Link key={art.id} href={`/articulos/${art.id}`} className="group block h-full">
          <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-full flex flex-col hover:border-[#8b5cf6]/40 hover:bg-[#110524]/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-5 text-[10px] md:text-xs uppercase tracking-widest font-bold flex-wrap">
                <span className="text-[#8b5cf6]">{art.categoria}</span>
                <span className="text-[#e5e4e2]/30 text-xl font-light leading-none pt-0.5">•</span>
                <span className="text-[#e5e4e2]/40">{art.tiempo}</span>
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 line-clamp-3 group-hover:text-[#e6e6fa] transition-colors leading-snug">
                {art.titulo}
              </h3>
              
              <p className="text-[#e5e4e2]/60 font-light leading-relaxed mb-8 line-clamp-3 flex-grow text-sm md:text-base">
                {art.extracto}
              </p>
              
              <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-auto">
                <span className="text-[#e5e4e2]/40 text-xs font-light tracking-wide">{art.fecha}</span>
                <div className="flex items-center gap-3">
                  {getMediaLogo(art.medio) ? (
                    <img 
                      src={getMediaLogo(art.medio)!} 
                      alt={`Logo de ${art.medio}`} 
                      className="h-3.5 max-w-[65px] object-contain brightness-0 invert opacity-55 group-hover:opacity-90 transition-opacity" 
                    />
                  ) : art.medio ? (
                    <span className="text-xs text-[#8b5cf6]/80 font-bold uppercase tracking-wider">{art.medio}</span>
                  ) : null}
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#8b5cf6]/50 group-hover:bg-[#8b5cf6]/10 transition-colors ml-2">
                    <span className="text-[#8b5cf6] text-lg leading-none">↗</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />

      {/* --- LAYER 1: PREMIUM MIDNIGHT-OBSIDIAN BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#5A189A]/10 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
        <div className="absolute bottom-[-25%] left-[-15%] w-[90%] md:w-[70%] h-[90%] md:h-[70%] bg-[#7A5C9A]/10 rounded-full blur-[200px] opacity-70" style={{ animation: 'mesh-2 45s ease-in-out infinite alternate-reverse' }}></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 block pt-40 pb-24 px-6 max-w-7xl mx-auto">
        
        {/* Intro */}
        <section className="mb-24 text-center max-w-3xl mx-auto">
          <div className="mb-6 px-5 py-1.5 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/5 backdrop-blur-[12px] shadow-[0_0_15px_rgba(139,92,246,0.2)] inline-flex justify-center items-center">
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#e6e6fa]">Hub de Producción</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white leading-[1.05]">
            Artículos y <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2] drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]">Publicaciones</span>
          </h1>
          <p className="text-lg md:text-xl text-[#e5e4e2]/70 font-light leading-relaxed">
            Una colección de ensayos, reflexiones analíticas, trabajos académicos y columnas de opinión sobre la historia política argentina, los procesos de democratización y los retos de la gestión pública moderna.
          </p>
        </section>

        {/* Artículos Periodísticos */}
        {periodisticos.length > 0 && (
          <section className="mb-24">
            <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                Artículos Periodísticos
              </h2>
            </div>
            {renderArticleGrid(periodisticos)}
          </section>
        )}

        {/* Entrevistas */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
              Entrevistas
            </h2>
          </div>
          {entrevistas.length > 0 ? renderArticleGrid(entrevistas) : (
            <div className="bg-[#0A0A0E]/40 border border-white/5 rounded-3xl p-12 text-center">
              <p className="text-[#e5e4e2]/50 font-light">Próximamente se publicarán las entrevistas realizadas en el marco de investigaciones académicas.</p>
            </div>
          )}
        </section>

        {/* Participación en Medios */}
        <section className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Participación en Medios
              </h2>
              <p className="text-[#e5e4e2]/60 font-light text-sm max-w-3xl">
                Entrevistas y espacios de análisis político en televisión y plataformas digitales.
              </p>
            </div>
            <a 
              href="https://www.youtube.com/@alfioacosta" 
              target="_blank" 
              rel="noopener noreferrer"
              className="shrink-0 px-6 py-3 rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20 hover:bg-[#8b5cf6] hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
            >
              Ver Canal de YouTube ↗
            </a>
          </div>
          
          {/* Cuadrícula de Videos (Placeholders) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full text-left">
            {[1, 2, 3].map((video) => (
              <div key={video} className="group bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-[#8b5cf6]/40 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                {/* Video Embed Placeholder */}
                <div className="aspect-video bg-[#110524] relative flex items-center justify-center">
                  <svg className="w-12 h-12 text-[#8b5cf6]/50 group-hover:text-[#8b5cf6] transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </div>
                {/* Info */}
                <div className="p-6">
                  <span className="text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold mb-3 block">Análisis Político</span>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#e6e6fa] transition-colors leading-snug">
                    [Título de la participación en TV]
                  </h3>
                  <p className="text-[#e5e4e2]/60 font-light text-sm line-clamp-2">
                    [Breve descripción del programa, el medio y los temas que se abordaron durante la entrevista.]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Enlace al Libro CTA */}
        <Link href="/libros" className="group/banner block mb-20 relative z-20">
          <div className="bg-gradient-to-tr from-[#0A0A0E] via-[#110524] to-[#1a0b2e] rounded-[3rem] p-12 lg:p-16 border border-[#8b5cf6]/20 group-hover/banner:border-[#8b5cf6]/40 transition-all duration-500 shadow-[0_0_60px_rgba(139,92,246,0.15)] group-hover/banner:shadow-[0_0_60px_rgba(139,92,246,0.3)] flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
            
            <div className="flex-1 w-full relative z-10 text-center md:text-left">
              <span className="text-[#8b5cf6] font-bold tracking-widest text-xs uppercase mb-4 block">Obra Completa</span>
              <h3 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 group-hover/banner:text-[#e6e6fa] transition-colors duration-500">Raúl Alfonsín y los Intelectuales</h3>
              <p className="text-[#e5e4e2]/70 text-lg font-light leading-relaxed mb-8">
                La consagración democrática explicada desde el rol orgánico del pensamiento intelectual en su construcción política en la Argentina.
              </p>
              <div className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full font-bold text-center tracking-wide transition-all duration-500 border bg-white text-[#0A0A0E] hover:bg-[#8b5cf6] hover:text-white shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover/banner:bg-[#8b5cf6] group-hover/banner:text-white border-transparent group-hover/banner:border-[#8b5cf6]/50 mt-4">
                <span>Descubrir el Libro</span>
              </div>
            </div>
            
            <div className="hidden md:block w-48 shrink-0 relative z-10">
              <div className="relative aspect-[2/3] w-full shadow-2xl rounded-sm overflow-hidden border border-white/10 group-hover/banner:border-[#8b5cf6]/50 transition-all duration-500 rotate-3 group-hover/banner:rotate-6 group-hover/banner:scale-105">
                <Image 
                  src="/Tapa_libro.jpg"
                  alt="Raúl Alfonsín y los intelectuales"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Link>

      </div>

      {/* FOOTER MODULARIZADO */}
      <Footer logoSrc="/Footer_Noticias.png" />
    </main>
  );
}

