"use client";

import { useState } from 'react';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Button } from '../../components/ui/Button';
import { ArticleCard } from '../../components/ui/ArticleCard';
import PageHeader from '../../components/ui/PageHeader';
import FilterScroller from '../../components/ui/FilterScroller';
import { ArrowIcon } from '../../components/ui/ArrowIcon';
import { articulosData } from './data';

const videosMedios = [
  {
    id: 'UaOYdMXfNVo',
    start: 3,
    medio: 'Radio Salta',
    titulo: 'Entrevista en Radio Salta',
    descripcion: 'Conversación sobre el libro Raúl Alfonsín y los intelectuales.'
  },
  {
    id: 'whny6purl4E',
    start: 0,
    medio: 'Canal 12',
    titulo: 'El Show del Lagarto',
    descripcion: 'Participación en El Show del Lagarto sobre el libro Raúl Alfonsín y los intelectuales.'
  },
  {
    id: 'ZIeGYI_QB6E',
    start: 14,
    medio: 'Canal 10',
    titulo: 'Entrevista en el Noticiero de Canal 10',
    descripcion: 'Presentación del libro Raúl Alfonsín y los intelectuales en el noticiero.'
  },
  {
    id: '56UMm0MTECY',
    start: 9,
    medio: 'Radio María Argentina',
    titulo: 'Entrevista en Radio María Argentina',
    descripcion: 'Conversación sobre el libro Raúl Alfonsín y los intelectuales.'
  }
];

export default function ArticulosIndexPage() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories: string[] = ['Todos', 'Análisis Político', 'Ensayos e Historia', 'Columnas de Opinión'];

  const filteredArticulos = activeCategory === 'Todos'
    ? articulosData
    : articulosData.filter(a => a.categoria === activeCategory);

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">
      <Header />

      {/* --- BACKGROUND AMBIENT LAYER --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#6A3FA0]/10 rounded-full blur-[180px] opacity-80"></div>
        <div className="absolute bottom-[-25%] left-[-15%] w-[90%] md:w-[70%] h-[90%] md:h-[70%] bg-[#9C86C8]/10 rounded-full blur-[200px] opacity-70"></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 block pt-36 md:pt-40 pb-10 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto">

        {/* Unified Page Header */}
        <PageHeader
          badge="Hub de Producción"
          titleMain="Artículos y"
          titleHighlight="Publicaciones"
          description="Una colección de ensayos, reflexiones analíticas, trabajos académicos y columnas de opinión sobre la historia política argentina, la democracia y la teoría constitucional."
        />

        {/* --- FILTROS DE CATEGORÍA --- */}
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

        {/* --- GRILLA DE ARTÍCULOS --- */}
        <section className="mb-12 md:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticulos.map((art) => (
              <ArticleCard key={art.id} articulo={art} />
            ))}
          </div>
        </section>

        {/* Participación en Medios & Videos */}
        <section className="mb-0 md:mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Participación en Medios
              </h2>
              <p className="text-[#e5e4e2]/60 font-light text-sm max-w-3xl">
                Entrevistas y participaciones en radio, televisión y plataformas digitales.
              </p>
            </div>
            <Button
              href="https://www.youtube.com/@alfioacosta"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
            >
              Ver Canal de YouTube <ArrowIcon direction="up-right" />
            </Button>
          </div>

          {/* Videos de participación en medios */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full text-left">
            {videosMedios.map((video) => (
              <div
                key={video.id}
                className="group bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
              >
                {/* Video Embed Container */}
                <div className="aspect-video bg-[#110524] relative">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?start=${video.start}`}
                    title={`${video.titulo} — Alfio Acosta`}
                    className="absolute inset-0 w-full h-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Info */}
                <div className="p-6">
                  <span className="text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold mb-2 block">
                    {video.medio}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F2F4F7] transition-colors leading-snug">
                    {video.titulo}
                  </h3>
                  <p className="text-[#e5e4e2]/60 font-light text-sm">
                    {video.descripcion}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
}
