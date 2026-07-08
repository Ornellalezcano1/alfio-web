import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Button } from '../../components/ui/Button';
import Image from 'next/image';

export default function Libros() {
  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />

      {/* --- LAYER 1: PREMIUM BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#5A189A]/10 rounded-full blur-[180px] opacity-80"></div>
      </div>

      <div className="relative z-10 pt-40 pb-24 px-6 max-w-7xl mx-auto">
        
        {/* Intro */}
        <section className="mb-20 text-center max-w-3xl mx-auto">
          <div className="mb-6 px-5 py-1.5 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/5 backdrop-blur-[12px] shadow-[0_0_15px_rgba(139,92,246,0.2)] inline-flex justify-center items-center">
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#e6e6fa]">Publicación Académica</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white leading-[1.05]">
            Libros y <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2] drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]">Publicaciones Especiales</span>
          </h1>
          <p className="text-lg md:text-xl text-[#e5e4e2]/70 font-light leading-relaxed">
            Explora las obras publicadas, investigaciones profundas y ensayos estructurales sobre la historia y la teoría política argentina.
          </p>
        </section>

        {/* Featured Book Section */}
        <section className="mb-24 relative">
          <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 items-center shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            
            {/* Background glowing effect */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8b5cf6]/10 to-transparent blur-[100px] pointer-events-none"></div>

            {/* Book Cover Image */}
            <div className="w-full lg:w-5/12 shrink-0 relative z-10 perspective-1000">
              <div className="relative aspect-[2/3] w-full max-w-md mx-auto shadow-[20px_20px_50px_rgba(0,0,0,0.8)] rounded-md overflow-hidden border border-white/5 transform transition-transform hover:scale-[1.02] duration-500">
                <Image 
                  src="/Tapa_libro.jpg"
                  alt="Raúl Alfonsín y los intelectuales"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Book Details */}
            <div className="w-full lg:w-7/12 relative z-10 flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                Alfonsín y los intelectuales: <br/> <span className="text-[#8b5cf6] font-light italic text-2xl md:text-4xl block mt-2">una aproximación al liberalismo político desde Parque Norte</span>
              </h2>
              
              <p className="text-[#e5e4e2]/80 text-lg md:text-xl font-light leading-relaxed mb-10">
                La consagración democrática explicada desde el rol orgánico del pensamiento intelectual en su construcción política en la Argentina. Esta obra propone una lectura del pensamiento político de Raúl Alfonsín a partir de su vínculo con distintos intelectuales y de su concepción del liberalismo político.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                  <h4 className="text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold mb-1">Editorial</h4>
                  <p className="text-white font-medium">Editorial UNC y EUDEBA</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                  <h4 className="text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold mb-1">Prólogo</h4>
                  <p className="text-white font-medium">Martín Diego Farrell</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                  <h4 className="text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold mb-1">Estudio Preliminar</h4>
                  <p className="text-white font-medium">Fabián Bosoer</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold mb-1">Temática</h4>
                    <p className="text-white font-medium">Historia y teoría política</p>
                  </div>
                  <div className="text-right border-l border-white/10 pl-4">
                    <h4 className="text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold mb-1">Páginas</h4>
                    <p className="text-white font-medium">412</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Prensa y Repercusiones */}
        <section className="mb-12 relative z-10">
          <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-tight flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#8b5cf6]"></span>
              Prensa y Repercusiones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* La Voz del Interior */}
              <a 
                href="https://www.lavoz.com.ar/politica/presentan-unc-alfonsin-intelectuales-alfio-acosta_0_DrxteENUcL.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#8b5cf6]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-8 flex items-center mb-4">
                    <img 
                      src="/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg" 
                      alt="La Voz del Interior" 
                      className="h-5 max-w-[120px] object-contain brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity" 
                    />
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    "Presentan en la UNC 'Alfonsín y los intelectuales', de Alfio Acosta"
                  </p>
                </div>
                <span className="text-xs text-[#8b5cf6] font-semibold flex items-center gap-1 group-hover:underline">
                  Leer nota <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>

              {/* Perfil */}
              <a 
                href="https://www.perfil.com/noticias/cordoba/alfonsin-los-intelectuales-y-el-liberalismo-politico-la-unc-presento-el-libro-de-alfio-acosta.phtml" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#8b5cf6]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-8 flex items-center mb-4">
                    <img 
                      src="/Perfil_logo.svg" 
                      alt="Perfil" 
                      className="h-3.5 max-w-[90px] object-contain brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity" 
                    />
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    "Alfonsín, los intelectuales y el liberalismo político: la UNC presentó el libro de Alfio Acosta"
                  </p>
                </div>
                <span className="text-xs text-[#8b5cf6] font-semibold flex items-center gap-1 group-hover:underline">
                  Leer nota <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>

              {/* Portal UNC */}
              <a 
                href="https://www.unc.edu.ar/comunicaci%C3%B3n/democracia-pensamiento-y-debate-se-present%C3%B3-%E2%80%9Cra%C3%BAl-alfons%C3%ADn-y-los-intelectuales%E2%80%9D-de" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#8b5cf6]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-8 flex items-center mb-4">
                    <span className="text-white/70 font-sans font-bold tracking-widest text-xs uppercase group-hover:text-white transition-colors flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]"></span>
                      Portal UNC
                    </span>
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    "Democracia, pensamiento y debate: se presentó 'Raúl Alfonsín y los intelectuales' de Alfio Acosta"
                  </p>
                </div>
                <span className="text-xs text-[#8b5cf6] font-semibold flex items-center gap-1 group-hover:underline">
                  Leer nota <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="mb-12 relative z-10">
          <div className="bg-gradient-to-r from-[#110524] to-[#0A0A0E] border border-[#8b5cf6]/30 p-8 md:p-12 rounded-[3rem] shadow-[0_0_40px_rgba(139,92,246,0.15)] flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex-1 text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">¿Querés comprar el libro o contactarte con el autor?</h3>
              <p className="text-[#e5e4e2]/60 font-light text-sm md:text-base max-w-2xl">
                El libro se encuentra disponible. Puedes comunicarte directamente para solicitar un ejemplar o consultar puntos de venta.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0 justify-start">
              <Button href="/contacto" className="shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                Contactar al Autor
              </Button>
              <a href="https://wa.me/5493512170039" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-black transition-all text-sm font-bold tracking-wide">
                WhatsApp (+54 351 2170039)
              </a>
            </div>
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
}
