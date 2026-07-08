import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Link from 'next/link';
import { articulosData } from '../articulos/data';

export default function Colaboraciones() {
  const colaboraciones = articulosData.filter(a => a.medio);

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />
      
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#5A189A]/10 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
      </div>

      <div className="relative z-10 block pt-40 pb-32 px-6 max-w-7xl mx-auto min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="mb-6 px-5 py-1.5 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/5 backdrop-blur-[12px] inline-flex justify-center items-center shadow-[0_0_15px_rgba(139,92,246,0.2)]">
          <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#e6e6fa]">Presencia en Medios</span>
        </div>
        <h1 className="font-heading text-5xl md:text-7xl font-bold mb-8 tracking-tight text-white">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2]">Colaboraciones</span>
        </h1>
        <p className="text-lg md:text-xl text-[#e5e4e2]/60 font-light max-w-2xl mx-auto leading-relaxed mb-16">
          Columnas de opinión, análisis político y reflexiones publicadas en los principales medios de comunicación del país.
        </p>

        {/* Grilla de Colaboraciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full text-left">
          {colaboraciones.map((art) => (
            <Link key={art.id} href={`/articulos/${art.id}`} className="group block h-full">
              <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-full flex flex-col hover:border-[#8b5cf6]/40 hover:bg-[#110524]/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative">
                <div className="flex items-center gap-3 mb-5 text-[10px] md:text-xs uppercase tracking-widest font-bold flex-wrap">
                  <span className="text-[#8b5cf6]">{art.medio}</span>
                  <span className="text-[#e5e4e2]/30 text-xl font-light leading-none pt-0.5">•</span>
                  <span className="text-[#e5e4e2]/40">{art.fecha}</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 line-clamp-3 group-hover:text-[#e6e6fa] transition-colors leading-snug">
                  {art.titulo}
                </h3>
                
                <p className="text-[#e5e4e2]/60 font-light leading-relaxed mb-8 line-clamp-3 flex-grow text-sm md:text-base">
                  {art.extracto}
                </p>
                
                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-auto">
                  <span className="text-[#8b5cf6]/80 text-xs font-bold uppercase tracking-wider">Leer Artículo</span>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#8b5cf6]/50 group-hover:bg-[#8b5cf6]/10 transition-colors ml-2">
                    <span className="text-[#8b5cf6] text-lg leading-none">↗</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
