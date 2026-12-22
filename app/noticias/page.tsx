"use client";

import { useState } from 'react';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Button } from '../../components/ui/Button';
import PageHeader from '../../components/ui/PageHeader';
import FilterScroller from '../../components/ui/FilterScroller';
import { ArrowIcon } from '../../components/ui/ArrowIcon';
import Image from 'next/image';

interface NoticiaItem {
  titulo: string;
  url: string;
  extracto: string;
  categoria: string;
  medio: string;
  fecha: string;
  imagen?: string;
  logoMedio?: string;
}

export default function NoticiasIndexPage() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const noticias: NoticiaItem[] = [
    {
      titulo: "Alfonsín, los intelectuales y las ideas que acompañaron la construcción",
      url: "https://www.eldiariocba.com.ar/locales/2026/11/2/alfonsin-los-intelectuales-y-las-ideas-que-acompanaron-la-construccion-142846.html",
      extracto: "El Diario aborda el libro de Alfio Acosta sobre Raúl Alfonsín, su vínculo con los intelectuales y las ideas que acompañaron la construcción democrática.",
      categoria: "Presentación de Libro",
      medio: "El Diario",
      fecha: "2 noviembre, 2026",
      imagen: "/imagenes-noticias/imagen alfonsin y los intelectuales ideas que acompañaron.avif",
    },
    {
      titulo: "Presentan un libro sobre Alfonsín a 43 años de su victoria en las presidenciales",
      url: "https://eleccionariovm.com.ar/presentan-un-libro-sobre-alfonsin-a-43-anos-de-su-victoria-en-las-presidenciales/",
      extracto: "Eleccionario anuncia la presentación del libro de Alfio Acosta en la Casa Radical de Villa María, en el marco del aniversario de la victoria presidencial de Raúl Alfonsín en 1983.",
      categoria: "Presentación de Libro",
      medio: "Eleccionario",
      fecha: "28 octubre, 2026",
      imagen: "/imagenes-noticias/imagen libro sobre alfonsin 43 años victoria.jpeg",
    },
    {
      titulo: "Encuentro a 43 años del triunfo de Raúl Alfonsín",
      url: "https://www.eldiariocba.com.ar/locales/2026/10/28/encuentro-a-43-anos-del-triunfo-de-raul-alfonsin-142616.html",
      extracto: "El Diario anuncia un encuentro conmemorativo a 43 años del triunfo de Raúl Alfonsín, en el marco de las actividades vinculadas a la presentación del libro de Alfio Acosta.",
      categoria: "Presentación de Libro",
      medio: "El Diario",
      fecha: "28 octubre, 2026",
      imagen: "/imagenes-noticias/imagen encuentro a 43 años.avif",
    },
    {
      titulo: "Un santiagueño volvió a su tierra con un libro que revisita las ideas de Raúl Alfonsín",
      url: "https://www.radiolv11.com.ar/noticia/un-santiagueno-volvio-a-su-tierra-con-un-libro-que-revisita-las-ideas-de-raul-alfonsin",
      extracto: "Alfio Germán Acosta presentó su obra en la 16.ª Feria del Libro de Santiago del Estero. El encuentro abordó el discurso de Parque Norte, el diálogo entre política y academia y la construcción de consensos democráticos.",
      categoria: "Presentación de Libro",
      medio: "Radio LV11",
      fecha: "6 octubre, 2026",
      imagen: "/imagenes-noticias/imagen santiagueño volvio a la tierra.jpeg",
    },
    {
      titulo: "Presentarán un libro sobre Raúl Alfonsín y su vínculo con los intelectuales en la Feria del Libro",
      url: "https://nuevodiarioweb.com.ar/provinciales/info-santiago-estero-presentaran-un-libro-sobre-raul-alfonsin-y-su-vinculo-con-los-intelectuales-en-la-feria-del-libro.htm",
      extracto: "Nuevo Diario Web anuncia la presentación del libro de Alfio Germán Acosta en la Feria del Libro de Santiago del Estero, una investigación sobre Alfonsín y su relación con los intelectuales durante la recuperación democrática.",
      categoria: "Presentación de Libro",
      medio: "Nuevo Diario Web",
      fecha: "29 septiembre, 2026",
      imagen: "/Tapa_libro.jpg",
    },
    {
      titulo: "Presentarán el libro 'Raúl Alfonsín y los intelectuales' en la 16° Feria del Libro de Santiago del Estero",
      url: "https://www.elliberal.com.ar/nota/93238/2026/09/presentaran-el-libro-raul-alfonsin-y-los-intelectuales-en-la-16%C2%B0-feria-del-libro-de-santiago-del-estero",
      extracto: "El Liberal anticipa la presentación de la obra en Santiago del Estero, con la participación de Alfio Acosta, Martín Díaz Achával y Adriana Medina, y el discurso de Parque Norte como eje del encuentro.",
      categoria: "Presentación de Libro",
      medio: "El Liberal",
      fecha: "29 septiembre, 2026",
      imagen: "/Tapa_libro.jpg",
    },
    {
      titulo: "Alfio Acosta presentó en la UNC su libro sobre el legado político e intelectual de Alfonsín",
      url: "https://bunkermedia.com.ar/contenido/809/alfio-acosta-presento-en-la-unc-su-libro-sobre-el-legado-politico-e-intelectual-",
      extracto: "Búnker Media reseña la presentación en la Universidad Nacional de Córdoba del libro de Alfio Acosta sobre Raúl Alfonsín y su vínculo con los intelectuales.",
      categoria: "Presentación de Libro",
      medio: "Búnker Media",
      fecha: "",
      imagen: "/imagenes-noticias/imagen noticia unc.webp",
    },
    {
      titulo: "Víctor Martínez habló en LV11 antes de acompañar a Alfio Acosta en la Feria del Libro",
      url: "https://www.radiolv11.com.ar/noticia/victor-martinez-hablo-en-lv11-antes-de-acompanar-a-alfio-acosta-en-la-feria-del-libro",
      extracto: "Radio LV11 anticipa la presentación de 'Raúl Alfonsín y los intelectuales' en la Feria del Libro de Santiago del Estero, con la participación de Alfio Acosta y Víctor Cristian Martínez en el Fórum.",
      categoria: "Presentación de Libro",
      medio: "Radio LV11",
      fecha: "29 septiembre, 2026",
      imagen: "/imagenes-noticias/noticia presentacion libro en santiago.webp",
    },
    {
      titulo: "Presentan en la UNC 'Alfonsín y los intelectuales', de Alfio Acosta",
      url: "https://www.lavoz.com.ar/politica/presentan-unc-alfonsin-intelectuales-alfio-acosta_0_DrxteENUcL.html",
      extracto: "El diario La Voz del Interior destaca la presentación de la nueva obra de Alfio Acosta en el Aula Magna de la Universidad Nacional de Córdoba.",
      categoria: "Presentación de Libro",
      medio: "La Voz del Interior",
      fecha: "Córdoba",
      logoMedio: "/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg",
      imagen: "/imagenes-articulos/Alfonsin_Ilustrado_1.jpg",
    },
    {
      titulo: "Alfonsín, los intelectuales y el liberalismo político: la UNC presentó el libro de Alfio Acosta",
      url: "https://www.perfil.com/noticias/cordoba/alfonsin-los-intelectuales-y-el-liberalismo-politico-la-unc-presento-el-libro-de-alfio-acosta.phtml",
      extracto: "Reseña especial del diario Perfil sobre el acto de presentación en la UNC y el debate abierto acerca del liberalismo democrático.",
      categoria: "Presentación de Libro",
      medio: "Perfil Córdoba",
      fecha: "Perfil Córdoba",
      logoMedio: "/Perfil_logo.svg",
      imagen: "/imagenes-articulos/Alfonsin_Ilustrado_2.jpg",
    },
    {
      titulo: "Democracia, pensamiento y debate: se presentó 'Raúl Alfonsín y los intelectuales' de Alfio Acosta",
      url: "https://www.unc.edu.ar/comunicaci%C3%B3n/democracia-pensamiento-y-debate-se-present%C3%B3-%E2%80%9Cra%C3%BAl-alfons%C3%ADn-y-los-intelectuales%E2%80%9D-de",
      extracto: "El portal oficial de la Universidad Nacional de Córdoba cubre en detalle la presentación de la obra en el Aula Magna.",
      categoria: "Prensa",
      medio: "Portal UNC",
      fecha: "UNC Córdoba",
      imagen: "/Tapa_libro.jpg",
    },
    {
      titulo: "Alfio Acosta presentó en Paraná su libro 'Raúl Alfonsín y el pensamiento democrático'",
      url: "https://www.unoentrerios.com.ar/escenario/alfio-acosta-presento-parana-su-libro-raul-alfonsin-y-el-pensamiento-democratico-n10260154.html",
      extracto: "Reseña y detalles sobre el acto de presentación de la obra en la capital entrerriana, abordando el legado y la vigencia del pensamiento de Raúl Alfonsín.",
      categoria: "Presentación de Libro",
      medio: "Uno Entre Ríos",
      fecha: "Paraná, Entre Ríos",
      imagen: "/imagenes-articulos/Alfonsin_Intelectuales_2.jpg",
    },
    {
      titulo: "Alfonsín, Milei y dos formas opuestas de entender la libertad",
      url: "https://www.rosario3.com/politica/alfonsin-milei-y-dos-formas-opuestas-de-entender-la-libertad-20260424-0008.html",
      extracto: "Columna de opinión que analiza y contrasta las visiones históricas de la libertad y la democracia representativa frente a las propuestas actuales.",
      categoria: "Análisis de Opinión",
      medio: "Rosario3",
      fecha: "Rosario, Santa Fe",
      imagen: "/imagenes-articulos/Recordamos_Alfonsin_1.jpg",
    },
    {
      titulo: "Alfonsín y la UCR: Alfio Acosta presenta su libro",
      url: "https://www.eltribuno.com/salta/2026-7-22-0-0-0-alfonsin-y-la-ucr-alfio-acosta-presenta-su-libro",
      extracto: "Reseña del diario El Tribuno de Salta sobre el acto de presentación del libro y el debate político institucional convocado en la provincia.",
      categoria: "Presentación de Libro",
      medio: "El Tribuno de Salta",
      fecha: "Julio 2026",
      imagen: "/imagenes-articulos/Alfonsin_Intelectuales_1.jpg",
    },
    {
      titulo: "Presentan este viernes un libro sobre Alfonsín y su pensamiento político",
      url: "https://nuevodiariodesalta.com.ar/presentan-este-viernes-un-libro-sobre-alfonsin-y-su-pensamiento-politico/",
      extracto: "Nuevo Diario de Salta destaca la investigación desarrollada a lo largo de casi cinco años sobre el vínculo de Alfonsín con los intelectuales.",
      categoria: "Presentación de Libro",
      medio: "Nuevo Diario de Salta",
      fecha: "Julio 2026",
      imagen: "/imagenes-articulos/Alfonsin_Intelectuales_2.jpg",
    },
    {
      titulo: "Intendente Jorge acompañó presentación de libro",
      url: "https://eltribunodejujuy.com/nota/2026-8-16-0-0-0-intendente-jorge-acompano-presentacion-de-libro",
      extracto: "Cobertura de El Tribuno de Jujuy sobre la presentación del libro con autoridades locales y académicos en San Salvador de Jujuy.",
      categoria: "Prensa",
      medio: "El Tribuno de Jujuy",
      fecha: "Agosto 2026",
      imagen: "/imagenes-articulos/Alfonsin_Intelectuales_3.jpg",
    },
    {
      titulo: "Alfio Acosta vuelve a Alfonsín: un libro que interpela al radicalismo en plena disputa por su identidad",
      url: "https://nuevadatar4.com.ar/nota/2660/alfio-acosta-vuelve-a-alfonsin-un-libro-que-interpela-al-radicalismo-en-plena-disputa-por-su-identidad/",
      extracto: "Mientras la UCR cordobesa atraviesa sus internas y discute su rumbo político, Alfio Acosta recorre el país recuperando las ideas de Alfonsín y el histórico discurso de Parque Norte. Una historia que cruza universidad pública, militancia y democracia.",
      categoria: "Prensa",
      medio: "Nueva Data R4",
      fecha: "",
      imagen: "/imagenes-noticias/imagen alfio acosta vuelve a alfonsin.jpg",
    },
    {
      titulo: "Alfonsín vuelve a la UNC: una lectura radical para pensar la política cuando el ruido reemplaza a las ideas",
      url: "https://nuevadatar4.com.ar/nota/2015/alfonsin-vuelve-a-la-unc-una-lectura-radical-para-pensar-la-politica-cuando-el-ruido-reemplaza-a-las-ideas/",
      extracto: "Política, ideas y democracia.",
      categoria: "Prensa",
      medio: "Nueva Data R4",
      fecha: "",
      imagen: "/Tapa_libro.jpg",
    }
  ];

  const categories = [
    'Todos',
    'Presentación de Libro',
    'Prensa',
    'Análisis de Opinión'
  ];

  const filteredNoticias = activeCategory === 'Todos'
    ? noticias
    : noticias.filter(n => n.categoria === activeCategory);

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">
      <Header />

      {/* Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[10%] right-[-10%] w-[70%] h-[70%] bg-[#6A3FA0]/10 rounded-full blur-[150px] opacity-70" style={{ animation: 'mesh-1 30s ease-in-out infinite alternate' }}></div>
      </div>

      <div className="relative z-10 pt-28 md:pt-40 pb-12 md:pb-32 px-4 sm:px-6 max-w-7xl mx-auto min-h-[70vh]">

        {/* Unified Page Header */}
        <PageHeader
          badge="Actualidad & Repercusiones"
          titleMain="Noticias y"
          titleHighlight="Novedades"
          description="Cobertura periodística, gacetillas institucionales y apariciones en medios nacionales y regionales."
        />

        {/* Barra de Filtros (Sin doble contenedor cápsula, fluid touch scrolling) */}
        <FilterScroller>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant="filter"
                size="sm"
                className="shrink-0 whitespace-nowrap"
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
        </FilterScroller>

        {/* Grilla de Noticias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNoticias.map((noticia, index) => (
            <a
              key={index}
              href={noticia.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0] rounded-[2rem]"
            >
              <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] h-full flex flex-col hover:border-[#6A3FA0]/40 hover:bg-[#110524]/50 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden">

                {/* Portada o Fallback Editorial */}
                <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#110524] to-[#0A0A0E] overflow-hidden border-b border-white/5">
                  {noticia.imagen ? (
                    <Image
                      src={noticia.imagen}
                      alt={noticia.titulo}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-10 h-10 rounded-full border border-[#6A3FA0]/30 bg-[#6A3FA0]/10 flex items-center justify-center mb-2 text-[#6A3FA0]">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3c.7 5 4 8.3 9 9-5 .7-8.3 4-9 9-.7-5-4-8.3-9-9 5-.7 8.3-4 9-9Z" /></svg>
                      </div>
                      <span className="text-xs uppercase tracking-widest text-[#e5e4e2]/60 font-bold">
                        {noticia.medio}
                      </span>
                    </div>
                  )}

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full border border-white/20 bg-black/75 backdrop-blur-md text-[#F2F4F7] text-[10px] uppercase tracking-widest font-bold">
                      {noticia.categoria}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#e5e4e2]/40 font-light mb-3">
                      <span>{noticia.medio}</span>
                      <span>{noticia.fecha}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#F2F4F7] transition-colors leading-snug">
                      {noticia.titulo}
                    </h3>

                    <p className="text-[#e5e4e2]/60 font-light leading-relaxed text-sm line-clamp-3 mb-6">
                      {noticia.extracto}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                    <div className="flex items-center gap-2">
                      {noticia.logoMedio ? (
                        <img
                          src={noticia.logoMedio}
                          alt={`Logo de ${noticia.medio}`}
                          className="h-3.5 max-w-[70px] object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                      ) : (
                        <span className="text-xs text-[#e5e4e2]/40 font-light">
                          {noticia.medio}
                        </span>
                      )}
                    </div>
                    <span className="rounded-full bg-[#6A3FA0] px-4 py-2 text-[10px] text-white font-medium uppercase tracking-wide group-hover:bg-[#552580] transition-colors inline-flex items-center gap-1 shadow-[0_0_16px_rgba(106,63,160,0.25)]">
                      Ver fuente <ArrowIcon direction="up-right" />
                    </span>
                  </div>
                </div>

              </div>
            </a>
          ))}
        </div>

      </div>

      <Footer />
    </main>
  );
}
