"use client";

import { useRef, useState } from 'react';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Button } from '../../components/ui/Button';
import PageHeader from '../../components/ui/PageHeader';
import { ArrowIcon } from '../../components/ui/ArrowIcon';
import Image from 'next/image';

const videosHorizontales = [
  { id: '8uSMZ_FIQQI', start: 6 },
  { id: 'UaOYdMXfNVo', start: 3 },
  { id: 'whny6purl4E', start: 0 },
  { id: 'ZIeGYI_QB6E', start: 14 },
  { id: '56UMm0MTECY', start: 9 },
];

const presentacionesLibro = [
  {
    id: 'rosario',
    ciudad: 'Rosario',
    fecha: '23 de abril',
    lugar: 'Georgia Garden Bistró',
    imagen: '/presentaciones-libro/1- Rosario.jpg.jpeg',
  },
  {
    id: 'parana',
    ciudad: 'Paraná',
    fecha: '14 de mayo',
    lugar: 'Biblioteca Provincial',
    imagen: '/presentaciones-libro/2- Parana.jpeg',
  },
  {
    id: 'cordoba',
    ciudad: 'Córdoba',
    fecha: '23 de junio',
    lugar: 'Centro Cultural UNC',
    imagen: '/presentaciones-libro/3- Cordoba.jpeg',
  },
  {
    id: 'salta',
    ciudad: 'Salta',
    fecha: '24 de julio',
    lugar: 'Bar Tribunales',
    imagen: '/presentaciones-libro/4- Salta.jpeg',
  },
  {
    id: 'villa-general-belgrano',
    ciudad: 'Villa General Belgrano',
    fecha: '12 de agosto',
    lugar: 'Potre Resto Bar',
    imagen: '/presentaciones-libro/5- VGB.jpg.jpeg',
  },
  {
    id: 'jujuy',
    ciudad: 'Jujuy',
    fecha: '14 de agosto',
    lugar: 'Feria del Libro Jujuy · Salón Éxodo',
    imagen: '/presentaciones-libro/7- Jujuy.jpg.jpeg',
  },
  {
    id: 'santiago-del-estero',
    ciudad: 'Santiago del Estero',
    fecha: '3 de octubre',
    lugar: '16.ª Feria del Libro',
    imagen: '/presentaciones-libro/8.2- Santiago del Estero.jpg.jpeg',
  },
];

export default function Libros() {
  const videosRef = useRef<HTMLDivElement>(null);
  const flyerDialogRef = useRef<HTMLDialogElement>(null);
  const [presentacionActiva, setPresentacionActiva] = useState('rosario');
  const [caraLibro, setCaraLibro] = useState<'portada' | 'contratapa'>('portada');

  const presentacionSeleccionada =
    presentacionesLibro.find(
      (presentacion) => presentacion.id === presentacionActiva
    ) || presentacionesLibro[0];

  const desplazarVideos = (direccion: -1 | 1) => {
    const carrusel = videosRef.current;
    if (!carrusel) return;

    const primeraTarjeta = carrusel.firstElementChild;
    if (!primeraTarjeta) return;

    const anchoTarjeta = primeraTarjeta.getBoundingClientRect().width;
    const separacion =
      parseFloat(window.getComputedStyle(carrusel).columnGap) || 0;

    const reducirMovimiento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    carrusel.scrollBy({
      left: direccion * (anchoTarjeta + separacion),
      behavior: reducirMovimiento ? 'auto' : 'smooth',
    });
  };

  const ampliarFlyer = () => {
    const dialogo = flyerDialogRef.current;
    if (dialogo && !dialogo.open) {
      dialogo.showModal();
    }
  };

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">
      <Header />

      {/* --- LAYER 1: PREMIUM BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#6A3FA0]/10 rounded-full blur-[180px] opacity-80"></div>
      </div>

      <div className="books-content relative z-10 pt-32 md:pt-40 pb-10 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto">

        {/* Unified Page Header */}
        <PageHeader
          badge="Publicación Académica"
          titleMain="Libros y"
          titleHighlight="Publicaciones Especiales"
          description="Exploración de las obras publicadas, investigaciones profundas y ensayos estructurales sobre la historia y la teoría política argentina."
        />

        {/* Featured Book Section */}
        <section className="mb-24 relative">
          <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 items-center shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">

            {/* Background glowing effect */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#6A3FA0]/10 to-transparent blur-[100px] pointer-events-none"></div>

            {/* Book Cover Image */}
            <div className="w-full lg:w-5/12 shrink-0 relative z-10 perspective-1000">
              <div className="relative aspect-[32/43] w-full max-w-md mx-auto shadow-[20px_20px_50px_rgba(0,0,0,0.8)] rounded-2xl overflow-hidden border border-white/10 transform transition-transform hover:scale-[1.02] duration-500 group">
                <Image
                  src={caraLibro === 'portada' ? '/Tapa_libro.jpg' : '/Contratapa_libro.jpg'}
                  alt={`${caraLibro === 'portada' ? 'Portada' : 'Contratapa'} de Raúl Alfonsín y los intelectuales`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain transition-opacity duration-300"
                  priority
                />
              </div>
              <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Elegir cara del libro">
                {(['portada', 'contratapa'] as const).map((cara) => (
                  <button
                    key={cara}
                    type="button"
                    aria-pressed={caraLibro === cara}
                    onClick={() => setCaraLibro(cara)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0] ${caraLibro === cara ? 'border-[#6A3FA0] bg-[#6A3FA0] text-white' : 'border-white/15 bg-white/5 text-white/70 hover:border-[#6A3FA0]/60'}`}
                  >
                    {cara}
                  </button>
                ))}
              </div>
            </div>

            {/* Book Details */}
            <div className="w-full lg:w-7/12 relative z-10 flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                Raúl Alfonsín y los intelectuales: <br /> <span className="text-[#6A3FA0] font-light italic text-2xl md:text-3xl block mt-2">una aproximación al liberalismo político desde Parque Norte</span>
              </h2>

              <div className="text-base md:text-lg text-[#e5e4e2]/80 font-light leading-relaxed mb-8 space-y-4">
                <p>
                  El libro propone una mirada profunda y original sobre el pensamiento político de Raúl Alfonsín, centrada en su vínculo con los intelectuales y en el análisis del histórico discurso de Parque Norte.
                </p>
                <p className="text-sm md:text-base text-[#e5e4e2]/65">
                  La obra es fruto de casi cinco años de investigación académica y política, desarrollada a partir de una metodología cualitativa de enfoque comprensivo-interpretativo y diseño flexible, orientada a reconstruir las relaciones entre pensamiento político, intelectuales y democracia en la Argentina contemporánea.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <h4 className="text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold mb-1">Editorial</h4>
                  <p className="text-white text-sm font-medium">Editorial de la Universidad Nacional de Córdoba y EUDEBA</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <h4 className="text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold mb-1">Prólogo</h4>
                  <p className="text-white text-sm font-medium">Martín Diego Farrell</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <h4 className="text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold mb-1">Estudio Preliminar</h4>
                  <p className="text-white text-sm font-medium">Fabián Bosoer</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <h4 className="text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold mb-1">Autor</h4>
                  <p className="text-white text-sm font-medium">Alfio Germán Acosta</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <h4 className="text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold mb-1">Páginas & Formato</h4>
                  <p className="text-white text-sm font-medium">412 páginas</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Recorrido de presentaciones del libro */}
        <section
          className="mb-24 relative z-10"
          aria-labelledby="presentaciones-libro-titulo"
        >
          <div className="mb-6 text-left">
            <span className="text-[#6A3FA0] font-bold text-xs uppercase tracking-widest mb-2 block">
              Encuentros y Presentaciones
            </span>
            <h3
              id="presentaciones-libro-titulo"
              className="font-heading text-2xl md:text-4xl font-bold text-white"
            >
              El libro en distintas ciudades
            </h3>
            <p className="text-sm text-[#e5e4e2]/60 font-light leading-relaxed mt-3 max-w-2xl">
              Un recorrido por los encuentros y espacios donde se compartieron
              las ideas de la obra. Seleccioná una ciudad para ver su presentación.
            </p>
          </div>

          <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-6 md:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">

            {/* Selector para móvil y tablet */}
            <div className="lg:hidden">
              <label
                htmlFor="ciudad-presentacion"
                className="block text-xs font-bold uppercase tracking-widest text-[#6A3FA0] mb-2"
              >
                Elegí una ciudad
              </label>
              <div className="relative">
              <select
                id="ciudad-presentacion"
                value={presentacionActiva}
                onChange={(event) => setPresentacionActiva(event.target.value)}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-[#0A0A0E] text-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#6A3FA0] max-md:appearance-none max-md:pr-10"
              >
                {presentacionesLibro.map((presentacion) => (
                  <option key={presentacion.id} value={presentacion.id}>
                    {presentacion.ciudad} · {presentacion.fecha}
                  </option>
                ))}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none md:hidden text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </div>
            </div>

            {/* Selector compacto para escritorio */}
            <div
              className="hidden lg:flex flex-col gap-1.5"
              role="group"
              aria-label="Elegir ciudad de la presentación"
            >
              {presentacionesLibro.map((presentacion) => {
                const activa = presentacion.id === presentacionActiva;

                return (
                  <button
                    key={presentacion.id}
                    type="button"
                    aria-pressed={activa}
                    aria-controls="flyer-presentacion"
                    onClick={() => setPresentacionActiva(presentacion.id)}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0] ${activa
                        ? 'border-[#6A3FA0]/50 bg-[#6A3FA0]/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-[#6A3FA0]/30 hover:bg-white/5'
                      }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-bold text-white text-sm leading-snug">
                        {presentacion.ciudad}
                      </span>
                      <span className="text-[11px] text-[#e5e4e2]/50 shrink-0">
                        {presentacion.fecha}
                      </span>
                    </span>
                    <span className="block text-[11px] text-[#e5e4e2]/60 font-light mt-1 leading-snug">
                      {presentacion.lugar}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Flyer seleccionado con altura limitada */}
            <div id="flyer-presentacion" className="min-w-0">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-white">
                    {presentacionSeleccionada.ciudad}
                  </h4>
                  <p className="text-xs text-[#e5e4e2]/60 font-light mt-1">
                    {presentacionSeleccionada.lugar}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full border border-[#6A3FA0]/30 bg-[#6A3FA0]/10 text-[#6A3FA0] text-[11px]">
                  {presentacionSeleccionada.fecha}
                </span>
              </div>

              <button
                type="button"
                onClick={ampliarFlyer}
                aria-label={`Ampliar flyer de la presentación en ${presentacionSeleccionada.ciudad}`}
                aria-haspopup="dialog"
                className="relative block w-full h-[340px] sm:h-[380px] lg:h-[clamp(260px,43vh,400px)] rounded-xl overflow-hidden border border-white/10 bg-black/20 cursor-zoom-in group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
              >
                <Image
                  key={presentacionSeleccionada.imagen}
                  src={presentacionSeleccionada.imagen}
                  alt={`Flyer de la presentación de Raúl Alfonsín y los intelectuales en ${presentacionSeleccionada.ciudad}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 600px"
                  className="object-contain"
                />
              </button>

              <button
                type="button"
                onClick={ampliarFlyer}
                className="mt-5 md:mt-2.5 text-xs text-[#6A3FA0] font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0] rounded"
              >
                Ampliar flyer <ArrowIcon direction="up-right" />
              </button>
            </div>
          </div>
        </section>

        {/* Publicaciones Académicas Especiales */}
        <section className="mb-24 relative z-10">
          <div className="mb-10 text-left">
            <span className="text-[#6A3FA0] font-bold text-xs uppercase tracking-widest mb-2 block">
              Ensayos & Revistas Académicas
            </span>
            <h3 className="font-heading text-2xl md:text-4xl font-bold text-white">
              Publicaciones Especiales
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Revista Todo es Historia */}
            <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between hover:border-[#6A3FA0]/40 transition-all duration-300">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="px-3 py-1 rounded-full border border-[#6A3FA0]/30 bg-[#6A3FA0]/10 text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold">
                    Todo es Historia
                  </span>
                  <span className="text-xs text-[#e5e4e2]/40 font-mono">Noviembre 2024</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">
                  Raúl Alfonsín: el discurso de Parque Norte
                </h4>
                <p className="text-sm text-[#e5e4e2]/70 font-light leading-relaxed mb-6">
                  Artículo de Alfio Germán Acosta sobre el discurso de Parque Norte de 1985 y la convocatoria a una convergencia democrática. Publicado en la revista Todo es Historia, n.º 682.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4">
                <Button
                  href="/articulos-pdf/alfio-acosta-parque-norte.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  icon
                >
                  Leer publicación en PDF
                </Button>
              </div>
            </div>

            {/* Revista Estudios CEA - UNC */}
            <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between hover:border-[#6A3FA0]/40 transition-all duration-300">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="px-3 py-1 rounded-full border border-[#6A3FA0]/30 bg-[#6A3FA0]/10 text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold">
                    CEA - UNC
                  </span>
                  <span className="text-xs text-[#e5e4e2]/40 font-mono">Julio–Diciembre 2025</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">
                  Las transiciones democráticas de Argentina y Chile
                </h4>
                <p className="text-sm text-[#e5e4e2]/70 font-light leading-relaxed mb-6">
                  Artículo académico de Alfio Germán Acosta que compara las transiciones democráticas de Argentina y Chile, los derechos humanos y los juicios a los militares. Publicado en Estudios (CEA–UNC), n.º 54, páginas 53–73.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4">
                <Button
                  href="/articulos-pdf/transiciones-democraticas-argentina-chile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  icon
                >
                  Leer publicación en PDF
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* YouTube Shorts Integradora */}
        <section className="mb-24 relative z-10">
          <div className="mb-10 text-left">
            <span className="text-[#6A3FA0] font-bold text-xs uppercase tracking-widest mb-2 block">
              Contenido Audiovisual
            </span>
            <h3 className="font-heading text-2xl md:text-4xl font-bold text-white">
              Presentaciones y Repercusiones en Cortos
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { id: 'aZMMxGHoXzs', title: 'Presentación de libro - Corto 1' },
              { id: 'c16QBKbwid4', title: 'Presentación de libro - Corto 2' },
              { id: '5yGkEuJ-6cU', title: 'Presentación de libro - Corto 3' },
            ].map((short) => (
              <div key={short.id} className="relative aspect-[9/16] w-full rounded-3xl overflow-hidden border border-white/10 bg-black/60 shadow-xl group">
                <iframe
                  src={`https://www.youtube.com/embed/${short.id}`}
                  title={short.title}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </section>

        {/* Videos horizontales */}
        <section
          className="mb-24 relative z-10"
          aria-labelledby="videos-horizontales-titulo"
        >
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="text-left">
              <span className="text-[#6A3FA0] font-bold text-xs uppercase tracking-widest mb-2 block">
                Contenido Audiovisual
              </span>
              <h3
                id="videos-horizontales-titulo"
                className="font-heading text-2xl md:text-4xl font-bold text-white"
              >
                Presentaciones y Repercusiones en Video
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => desplazarVideos(-1)}
                aria-label="Ver video anterior"
                aria-controls="carrusel-videos"
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 text-white flex items-center justify-center hover:border-[#6A3FA0]/50 hover:bg-[#6A3FA0]/10 hover:text-[#6A3FA0] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => desplazarVideos(1)}
                aria-label="Ver video siguiente"
                aria-controls="carrusel-videos"
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 text-white flex items-center justify-center hover:border-[#6A3FA0]/50 hover:bg-[#6A3FA0]/10 hover:text-[#6A3FA0] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          <div
            id="carrusel-videos"
            ref={videosRef}
            role="region"
            aria-label="Videos de Alfio Acosta"
            tabIndex={0}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0] rounded-3xl"
          >
            {videosHorizontales.map((video, index) => (
              <div
                key={video.id}
                className="min-w-0 shrink-0 basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] snap-start"
              >
                <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-white/10 bg-black/60 shadow-xl">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?start=${video.start}`}
                    title={`Alfio Acosta - Video ${index + 1}`}
                    className="absolute inset-0 w-full h-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Prensa y Repercusiones */}
        <section className="mb-16 relative z-10">
          <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-tight flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#6A3FA0]"></span>
              Prensa y Repercusiones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* La Voz del Interior */}
              <a
                href="https://www.lavoz.com.ar/politica/presentan-unc-alfonsin-intelectuales-alfio-acosta_0_DrxteENUcL.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#6A3FA0]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 flex h-6 w-24 items-center">
                    <img
                      src="/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg"
                      alt="La Voz del Interior"
                      className="h-4 w-20 object-contain brightness-0 invert opacity-80 transition-opacity group-hover:opacity-100"
                    />
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    &quot;Presentan en la UNC &apos;Alfonsín y los intelectuales&apos;, de Alfio Acosta&quot;
                  </p>
                </div>
                <span className="self-start rounded-full bg-[#6A3FA0] px-4 py-2 text-xs text-white font-semibold flex items-center gap-1 group-hover:bg-[#552580] transition-colors shadow-[0_0_16px_rgba(106,63,160,0.25)]">
                  Leer nota <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>

              {/* Perfil */}
              <a
                href="https://www.perfil.com/noticias/cordoba/alfonsin-los-intelectuales-y-el-liberalismo-politico-la-unc-presento-el-libro-de-alfio-acosta.phtml"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#6A3FA0]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 flex h-6 w-24 items-center">
                    <img
                      src="/Perfil_logo.svg"
                      alt="Perfil"
                      className="h-4 w-20 object-contain brightness-0 invert opacity-80 transition-opacity group-hover:opacity-100"
                    />
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    &quot;Alfonsín, los intelectuales y el liberalismo político: la UNC presentó el libro de Alfio Acosta&quot;
                  </p>
                </div>
                <span className="self-start rounded-full bg-[#6A3FA0] px-4 py-2 text-xs text-white font-semibold flex items-center gap-1 group-hover:bg-[#552580] transition-colors shadow-[0_0_16px_rgba(106,63,160,0.25)]">
                  Leer nota <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>

              {/* Portal UNC */}
              <a
                href="https://www.unc.edu.ar/comunicaci%C3%B3n/democracia-pensamiento-y-debate-se-present%C3%B3-%E2%80%9Cra%C3%BAl-alfons%C3%ADn-y-los-intelectuales%E2%80%9D-de"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#6A3FA0]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-8 flex items-center mb-4">
                    <span className="text-white/70 font-sans font-bold tracking-widest text-xs uppercase group-hover:text-white transition-colors flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6A3FA0]"></span>
                      Portal UNC
                    </span>
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    &quot;Democracia, pensamiento y debate: se presentó &apos;Raúl Alfonsín y los intelectuales&apos; de Alfio Acosta&quot;
                  </p>
                </div>
                <span className="self-start rounded-full bg-[#6A3FA0] px-4 py-2 text-xs text-white font-semibold flex items-center gap-1 group-hover:bg-[#552580] transition-colors shadow-[0_0_16px_rgba(106,63,160,0.25)]">
                  Leer nota <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>

              {/* El Tribuno de Salta */}
              <a
                href="https://www.eltribuno.com/salta/2026-7-22-0-0-0-alfonsin-y-la-ucr-alfio-acosta-presenta-su-libro"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 hover:bg-[#110524]/50 border border-white/10 hover:border-[#6A3FA0]/40 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-8 flex items-center mb-4">
                    <span className="text-[#6A3FA0] font-bold text-xs uppercase tracking-widest">El Tribuno de Salta</span>
                  </div>
                  <p className="text-white/80 text-sm font-light leading-relaxed mb-6 group-hover:text-white transition-colors">
                    &quot;Alfonsín y la UCR: Alfio Acosta presenta su libro&quot;
                  </p>
                </div>
                <span className="self-start rounded-full bg-[#6A3FA0] px-4 py-2 text-xs text-white font-semibold flex items-center gap-1 group-hover:bg-[#552580] transition-colors shadow-[0_0_16px_rgba(106,63,160,0.25)]">
                  Leer nota <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="mb-12 relative z-10">
          <div className="bg-gradient-to-r from-[#110524] to-[#0A0A0E] border border-[#6A3FA0]/30 p-8 md:p-12 rounded-2xl shadow-[0_0_40px_rgba(106,63,160,0.15)] flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex-1 text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">¿Querés adquirir el libro o consultar al autor?</h3>
              <p className="text-[#e5e4e2]/60 font-light text-sm md:text-base max-w-2xl">
                La obra se encuentra editada por la Universidad Nacional de Córdoba y EUDEBA. Podés comunicarte directamente para solicitar un ejemplar.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0 justify-start">
              <Button href="/contacto" className="shadow-[0_0_20px_rgba(106,63,160,0.3)]">
                Contactar al Autor
              </Button>
            </div>
          </div>
        </section>

      </div>

      {/* Ampliación del flyer */}
      <dialog
        ref={flyerDialogRef}
        aria-labelledby="flyer-ampliado-titulo"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/10 bg-[#0A0A0E] text-[#e5e4e2] p-0 shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0A0A0E] p-4 md:px-6">
          <h4
            id="flyer-ampliado-titulo"
            className="font-bold text-white text-sm md:text-base"
          >
            Presentación en {presentacionSeleccionada.ciudad}
          </h4>
          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              aria-label="Cerrar flyer ampliado"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-[#6A3FA0]/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </form>
        </div>

        <div className="p-3 md:p-6">
          <Image
            src={presentacionSeleccionada.imagen}
            alt={`Flyer completo de la presentación en ${presentacionSeleccionada.ciudad}`}
            width={1200}
            height={1600}
            sizes="(max-width: 768px) 100vw, 768px"
            className="block w-full h-auto rounded-xl"
          />
        </div>
      </dialog>

      <style jsx>{`
        #carrusel-videos {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        #carrusel-videos::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <Footer />
    </main>
  );
}
