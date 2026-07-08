import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Link from 'next/link';

export default function NoticiasIndexPage() {
  const noticias = [
    {
      titulo: "Presentan en la UNC 'Alfonsín y los intelectuales', de Alfio Acosta",
      url: "https://www.lavoz.com.ar/politica/presentan-unc-alfonsin-intelectuales-alfio-acosta_0_DrxteENUcL.html",
      extracto: "El diario La Voz del Interior destaca la presentación de la nueva obra de Alfio Acosta en la Universidad Nacional de Córdoba, analizando el rol intelectual durante el alfonsinismo.",
      categoria: "Prensa / Presentación de Libro",
      fecha: "La Voz del Interior",
    },
    {
      titulo: "Alfonsín, los intelectuales y el liberalismo político: la UNC presentó el libro de Alfio Acosta",
      url: "https://www.perfil.com/noticias/cordoba/alfonsin-los-intelectuales-y-el-liberalismo-politico-la-unc-presento-el-libro-de-alfio-acosta.phtml",
      extracto: "Reseña especial del diario Perfil sobre el acto de presentación en la UNC y el debate abierto acerca del liberalismo y el pensamiento de Raúl Alfonsín.",
      categoria: "Prensa / Presentación de Libro",
      fecha: "Perfil",
    },
    {
      titulo: "Democracia, pensamiento y debate: se presentó 'Raúl Alfonsín y los intelectuales' de Alfio Acosta",
      url: "https://www.unc.edu.ar/comunicaci%C3%B3n/democracia-pensamiento-y-debate-se-present%C3%B3-%E2%80%9Cra%C3%BAl-alfons%C3%ADn-y-los-intelectuales%E2%80%9D-de",
      extracto: "El portal oficial de la Universidad Nacional de Córdoba cubre en detalle la presentación de la obra y el diálogo democrático generado en el Aula Magna.",
      categoria: "Prensa / Presentación de Libro",
      fecha: "Portal UNC",
    },
    {
      titulo: "Alfio Acosta presentó en Paraná su libro 'Raúl Alfonsín y el pensamiento democrático'",
      url: "https://www.unoentrerios.com.ar/escenario/alfio-acosta-presento-parana-su-libro-raul-alfonsin-y-el-pensamiento-democratico-n10260154.html",
      extracto: "Reseña y detalles sobre el acto de presentación de la obra en la capital entrerriana, abordando el legado y la vigencia del pensamiento de Raúl Alfonsín.",
      categoria: "Presentación de Libro",
      fecha: "Paraná, Entre Ríos",
    },
    {
      titulo: "Alfio Acosta presentó en Rosario su libro sobre Alfonsín y el vínculo con los intelectuales",
      url: "https://www.perfil.com.ar/noticias/cordoba/alfio-acosta-presento-en-rosario-su-libro-sobre-alfonsin-y-el-vinculo-con-los-intelectuales.phtml",
      extracto: "La presentación de la investigación en Rosario focaliza en el rol de los pensadores y la construcción del discurso democrático argentino.",
      categoria: "Presentación de Libro",
      fecha: "Rosario, Santa Fe",
    },
    {
      titulo: "Alfonsín, Milei y dos formas opuestas de entender la libertad",
      url: "https://www.rosario3.com/politica/alfonsin-milei-y-dos-formas-opuestas-de-entender-la-libertad-20260424-0008.html",
      extracto: "Columna de opinión que analiza y contrasta las visiones históricas de la libertad y la democracia representativa frente a las propuestas actuales.",
      categoria: "Análisis de Opinión",
      fecha: "Rosario3",
    }
  ];

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />
      
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[10%] right-[-10%] w-[70%] h-[70%] bg-[#5A189A]/10 rounded-full blur-[150px] opacity-70" style={{ animation: 'mesh-1 30s ease-in-out infinite alternate' }}></div>
      </div>

      <div className="relative z-10 pt-40 pb-32 px-6 max-w-7xl mx-auto min-h-[70vh]">
        
        {/* Título de Página */}
        <div className="text-center mb-24">
          <div className="mb-6 px-5 py-1.5 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/5 backdrop-blur-[12px] inline-flex justify-center items-center shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#e6e6fa]">Actualidad</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-8 tracking-tight text-white">
            Noticias y <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2]">Novedades</span>
          </h1>
          <p className="text-lg md:text-xl text-[#e5e4e2]/60 font-light max-w-2xl mx-auto leading-relaxed">
            Publicaciones, gacetillas de prensa y novedades sobre las actividades y participaciones más recientes.
          </p>
        </div>

        {/* Grilla de Noticias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {noticias.map((noticia, index) => (
            <a key={index} href={noticia.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 h-full flex flex-col hover:border-[#8b5cf6]/40 hover:bg-[#110524]/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
                <div className="relative z-10 flex flex-col h-full">
                  
                  <div className="flex items-center gap-3 mb-5 text-[10px] md:text-xs uppercase tracking-widest font-bold flex-wrap">
                    <span className="text-[#8b5cf6]">{noticia.categoria}</span>
                    <span className="text-[#e5e4e2]/30 text-xl font-light leading-none pt-0.5">•</span>
                    <span className="text-[#e5e4e2]/40">{noticia.fecha}</span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-[#e6e6fa] transition-colors leading-snug">
                    {noticia.titulo}
                  </h3>
                  
                  <p className="text-[#e5e4e2]/60 font-light leading-relaxed mb-8 flex-grow text-sm md:text-base">
                    {noticia.extracto}
                  </p>
                  
                  <div className="flex items-center justify-end border-t border-white/5 pt-6 mt-auto">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#8b5cf6]/80 font-bold uppercase tracking-wider">Ver Fuente ↗</span>
                      <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#8b5cf6]/50 group-hover:bg-[#8b5cf6]/10 transition-colors ml-2">
                        <span className="text-[#8b5cf6] text-lg leading-none">↗</span>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
      
      <Footer logoSrc="/Footer_Noticias.png" />
    </main>
  );
}
