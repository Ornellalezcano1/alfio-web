"use client";

import { useState } from 'react';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { Button } from '../components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

import { articulosData } from './articulos/data';


export default function Home() {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />

      {/* --- LAYER 1: PREMIUM MIDNIGHT-OBSIDIAN BACKGROUND & SOFT ORBS --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        {/* Soft Radial Orb 1: Electric Deep Violet (Top Right) */}
        <div className="absolute top-[-20%] right-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#5A189A]/15 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
        
        {/* Soft Radial Orb 2: Muted Amethyst (Bottom Left) */}
        <div className="absolute bottom-[-25%] left-[-15%] w-[90%] md:w-[70%] h-[90%] md:h-[70%] bg-[#7A5C9A]/10 rounded-full blur-[200px] opacity-70" style={{ animation: 'mesh-2 45s ease-in-out infinite alternate-reverse' }}></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 block">

        {/* 1. HERO SECTION WITH BACKGROUND GRAPHIC & SUMMARIZED STORYTELLING */}
        <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden px-6 pt-24 pb-12">
          
          {/* --- LAYER 2: ABSTRACT ANIMATED 'ARTICULATOR' GRAPHIC (CONFINED TO HERO BACKGROUND) --- */}
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-60 pointer-events-none mix-blend-screen px-6">
            <div className="relative w-[30rem] h-[30rem] md:w-[60rem] md:h-[60rem] flex items-center justify-center scale-[1.3] md:scale-[1.8] transform translate-y-[5%]">
              {/* Inner Data Orbit */}
              <div className="absolute w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] border border-[#8b5cf6]/30 rounded-full animate-[spin_20s_linear_infinite]" style={{ borderStyle: 'dashed' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white shadow-[0_0_20px_white] rounded-full"></div>
              </div>
              
              {/* Outer Flow Orbit */}
              <div className="absolute w-[30rem] md:w-[60rem] h-[30rem] md:h-[60rem] border border-[#5A189A]/50 rounded-full animate-[spin_30s_linear_infinite_reverse]">
                <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-[#6a3fa0] shadow-[0_0_25px_#6a3fa0] rounded-full"></div>
                <div className="absolute bottom-[15%] left-[15%] -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-[#8b5cf6] shadow-[0_0_20px_#8b5cf6] rounded-full"></div>
              </div>
              
              {/* Intersection Rings */}
              <div className="absolute w-[15rem] md:w-[30rem] h-[15rem] md:h-[30rem] border border-[#8b5cf6]/20 rounded-full animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center">
            
            {/* Animated Purple Stroke Badge */}
            <div className="relative mb-10 flex justify-center items-center">
              <div className="absolute inset-0 rounded-full border border-[#8b5cf6] animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-40"></div>
              <div className="relative px-6 py-1.5 md:py-2 rounded-full border border-[#8b5cf6]/80 bg-[#8b5cf6]/10 backdrop-blur-[12px] shadow-[0_0_25px_rgba(139,92,246,0.3)] flex justify-center items-center">
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#e6e6fa]">
                  PENSAMIENTO Y DEMOCRACIA
                </span>
              </div>
            </div>

            {/* Title: Alfio Acosta */}
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[8rem] font-bold mb-10 tracking-tight uppercase leading-[0.95] text-white drop-shadow-[0_0_30px_rgba(139,92,246,0.3)]">
              ALFIO ACOSTA
            </h1>

            {/* Summarized Storytelling Subtitle */}
            <p className="text-base md:text-xl text-[#e5e4e2]/90 font-sans font-light leading-relaxed tracking-wide max-w-3xl mb-14 drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)]">
              Ideas para entender el presente, intervenir en la realidad y construir el futuro.
              <br/><br/>
              Sociólogo y politólogo. Analizo el presente desde la teoría política y la sociología y participo activamente en la práctica política y en el debate público argentino.
            </p>

            {/* Restored CTAs */}
            <div className="flex flex-col sm:flex-row justify-center gap-5 w-full sm:w-auto relative z-20">
              <Button href="/sobre-mi" variant="primary" icon>
                Explorar trayectoria
              </Button>
              
              <Button href="/contacto" variant="secondary">
                Contactar
              </Button>
            </div>
          </div>
        </section>

        {/* --- 2. ARTÍCULOS RECIENTES (EDITORIAL) --- */}
        <section id="editorial" className="py-24 bg-[#050508] text-white px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <span className="text-[#8b5cf6] font-bold uppercase tracking-tighter text-sm mb-2 block">Pensamiento</span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">Artículos Recientes</h2>
              </div>
              <Button href="/articulos" variant="secondary" className="scale-90 origin-left md:origin-right">
                Ver todos los textos
              </Button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {articulosData.slice(0, 3).map((articulo) => (
                <Link key={articulo.id} href={`/articulos/${articulo.id}`} className="group bg-white/5 backdrop-blur-sm p-8 rounded-[2rem] border border-white/10 hover:border-[#8b5cf6]/40 shadow-sm hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden relative">
                  <div className="relative z-10">
                    <span className="text-[10px] font-black text-[#8b5cf6] uppercase tracking-widest mb-4 block opacity-80">{articulo.categoria}</span>
                    <h3 className="font-heading text-2xl font-bold mb-4 leading-tight group-hover:text-[#e6e6fa] transition-colors text-white">{articulo.titulo}</h3>
                    <p className="text-[#e5e4e2]/60 text-sm mb-8 line-clamp-3 leading-relaxed">
                      {articulo.extracto}
                    </p>
                  </div>
                  <div className="text-[11px] text-[#e5e4e2]/40 font-bold border-t border-white/10 pt-4 uppercase relative z-10">{articulo.fecha}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* --- 3. EL LIBRO (OBRA DESTACADA) --- */}
        <section id="libro" className="py-24 relative overflow-hidden px-6 bg-[#0A0A0E]/90 backdrop-blur-md border-y border-white/5">
          <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-16">
            {/* Book Cover Image */}
            <div className="w-full md:w-[35%] aspect-[2/3] relative rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.9)] group hover:shadow-[0_0_60px_rgba(139,92,246,0.3)] transition-all duration-500 overflow-hidden border border-white/10 md:rotate-y-[0deg] transform-style-3d perspective-[1000px]">
              <Image 
                src="/Tapa_libro.jpg" 
                alt="Portada del libro: Raúl Alfonsín y los intelectuales" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" 
              />
            </div>
            
            {/* Book Info */}
            <div className="w-full md:w-[65%]">
              <span className="text-[#8b5cf6] font-bold tracking-widest text-xs uppercase mb-4 block">
                Obra Destacada
              </span>
              <h2 className="font-heading text-4xl md:text-6xl lg:text-[4.5rem] font-bold mb-2 text-white leading-[1.05] tracking-tight drop-shadow-xl flex flex-col items-start gap-1">
                <span>Raúl Alfonsín</span>
                <span className="text-3xl md:text-5xl text-[#e5e4e2]/60 font-light tracking-wide">
                  y los intelectuales
                </span>
              </h2>
              
              <div className="w-12 h-1 bg-gradient-to-r from-[#8b5cf6] to-[#6a3fa0] mb-8 rounded-full"></div>

              <div className="text-lg md:text-xl text-[#e5e4e2]/80 mb-12 font-sans font-light max-w-2xl leading-relaxed drop-shadow-md space-y-4">
                <p>
                  Una exploración inmersiva sobre cómo las ideas, el poderoso debate crítico y el compromiso cívico de sus pensadores modelaron el retorno y la consolidación de la democracia argentina, dotando de profundo sentido a una época absolutamente bisagra en nuestra historia política.
                </p>
                <div className="pt-4 border-t border-white/10 space-y-2 text-sm text-[#e5e4e2]/60">
                  <p><strong className="text-white">Prólogo:</strong> Martín Diego Farrell</p>
                  <p><strong className="text-white">Estudio preliminar:</strong> Fabián Bosoer</p>
                  <p><strong className="text-white">Editorial:</strong> Editorial de la Universidad Nacional de Córdoba (UNC) y EUDEBA</p>
                </div>
              </div>
              
              <Button href="/libros" variant="secondary" className="mt-8">
                Adquirir Ejemplar
              </Button>
            </div>
          </div>
        </section>

        {/* --- 4. NOTICIAS Y NOVEDADES --- */}
        <section id="noticias" className="py-24 bg-[#0B0C10] px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#8b5cf6]/5 to-transparent pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <span className="text-[#8b5cf6] font-bold uppercase tracking-tighter text-sm mb-2 block">Actualidad</span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">Noticias y Novedades</h2>
              </div>
            </div>

            <div className="relative group">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6]/10 to-transparent blur-[80px] rounded-[3rem] opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            
            <a href="https://www.rosario3.com/politica/alfonsin-milei-y-dos-formas-opuestas-de-entender-la-libertad-20260424-0008.html" target="_blank" rel="noopener noreferrer" className="relative flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 hover:border-[#8b5cf6]/40 rounded-[2.5rem] p-8 md:p-12 transition-all duration-500 overflow-hidden group/card shadow-[0_0_40px_rgba(0,0,0,0.5)]">
              
              {/* Decorative inner gradient */}
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#8b5cf6]/5 to-transparent pointer-events-none"></div>

              {/* Content */}
              <div className="flex-1 z-10 relative w-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/10 text-[#8b5cf6] text-[10px] uppercase tracking-widest font-bold">
                    Destacado
                  </span>
                  <span className="text-[#e5e4e2]/40 text-xs font-light tracking-widest uppercase">Análisis de Opinión</span>
                </div>
                
                <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-[1.2] group-hover/card:text-[#e6e6fa] transition-colors max-w-3xl">
                  Alfonsín, Milei y dos formas opuestas de entender la libertad
                </h3>
                
                <p className="text-[#e5e4e2]/60 text-base md:text-lg font-light mb-10 max-w-2xl leading-relaxed">
                  Columna de opinión que analiza y contrasta las visiones históricas de la libertad y la democracia representativa frente a las propuestas actuales.
                </p>
                
                <div className="inline-flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover/card:border-[#8b5cf6] group-hover/card:bg-[#8b5cf6] group-hover/card:text-white text-[#8b5cf6] transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0)] group-hover/card:shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                    <span className="text-xl leading-none">↗</span>
                  </div>
                  <span className="text-white/70 group-hover/card:text-white font-bold uppercase tracking-widest text-xs transition-colors">
                    Leer en Rosario3
                  </span>
                </div>
              </div>

              {/* Visual Element / Abstraction */}
              <div className="hidden md:flex w-1/3 aspect-square relative items-center justify-center shrink-0">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#8b5cf6]/10 to-transparent rounded-full blur-2xl"></div>
                <div className="w-48 h-48 rounded-full border border-white/5 border-t-[#8b5cf6]/60 border-l-[#8b5cf6]/30 animate-[spin_8s_linear_infinite]"></div>
                <div className="absolute w-32 h-32 rounded-full border border-white/10 border-b-[#8b5cf6]/80 animate-[spin_12s_linear_infinite_reverse]"></div>
                <div className="absolute w-16 h-16 bg-[#8b5cf6]/20 backdrop-blur-sm rounded-full shadow-[0_0_30px_rgba(139,92,246,0.3)]"></div>
              </div>
            </a>
          </div>
          </div>
        </section>

        {/* --- 5. MILITANDO IDEAS --- */}
        <section id="militando-ideas" className="py-24 bg-[#050508] text-white px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#8b5cf6] font-bold uppercase tracking-tighter text-sm mb-4 block">Compromiso en Acción</span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-8">Militando Ideas</h2>
              <p className="text-xl md:text-2xl text-[#e5e4e2]/80 font-sans font-light italic leading-relaxed">
                "La política necesita ideas, pero también requiere compromiso con la realidad para transformarla y moldear al futuro."
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div 
                  key={item} 
                  onClick={() => setActiveImage(`/Militando_Ideas_${item}.jpeg`)}
                  className="aspect-square bg-[#0A0A0E] rounded-2xl border border-white/5 flex items-center justify-center group overflow-hidden relative shadow-[0_0_20px_rgba(0,0,0,0.3)] hover:border-[#8b5cf6]/40 transition-all duration-300 cursor-pointer"
                >
                  <Image
                    src={`/Militando_Ideas_${item}.jpeg`}
                    alt={`Militando Ideas ${item}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/85 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CONTACT SECTION (FORM) */}
        <section id="contacto" className="py-32 relative overflow-hidden px-6 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#130724] via-[#050508] to-[#050508] border-t border-white/5">
          <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Contact Text */}
            <div className="text-left">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-8 h-[2px] bg-[#8b5cf6]"></div>
                <span className="text-[#8b5cf6] font-bold tracking-widest text-xs uppercase">Contacto Directo</span>
              </div>
              <h2 className="font-heading text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">Hablemos</h2>
              <p className="text-lg md:text-xl text-[#e5e4e2]/70 mb-10 font-light max-w-lg leading-relaxed">
                Ya sea para debatir sobre políticas públicas, invitaciones académicas o plantear un nuevo proyecto de gestión, mi buzón siempre está abierto.
              </p>
              
              <div className="space-y-6">
                 <div className="flex items-center gap-5 text-[#e5e4e2]/80 group">
                   <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#8b5cf6]/20 group-hover:border-[#8b5cf6]/50 transition-all duration-300">
                     <svg className="w-6 h-6 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                   </div>
                   <div>
                     <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/40 font-bold mb-1">Emails Institucionales</p>
                     <div className="flex flex-col">
                       <a href="mailto:alfiogacosta@gmail.com" className="text-base font-medium hover:text-[#8b5cf6] transition-colors">alfiogacosta@gmail.com</a>
                       <a href="mailto:alfioacosta@mi.unc.edu.ar" className="text-base font-medium hover:text-[#8b5cf6] transition-colors">alfioacosta@mi.unc.edu.ar</a>
                     </div>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-5 text-[#e5e4e2]/80 group mt-4">
                   <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#25D366]/20 group-hover:border-[#25D366]/50 transition-all duration-300">
                     <svg className="w-6 h-6 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z"></path></svg>
                   </div>
                   <div>
                     <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/40 font-bold mb-1">WhatsApp</p>
                     <a href="https://wa.me/5493512170039" target="_blank" rel="noopener noreferrer" className="text-base font-medium hover:text-[#25D366] transition-colors">+54 351 2170039</a>
                   </div>
                 </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 p-8 md:p-10 rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <form className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="nombre" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold ml-1">Nombre Completo</label>
                    <input type="text" id="nombre" className="bg-[#050508]/80 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all" placeholder="Lic. Alfio Acosta" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold ml-1">Correo Electrónico</label>
                    <input type="email" id="email" className="bg-[#050508]/80 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all" placeholder="correo@institucion.com" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                    <label htmlFor="asunto" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold ml-1">Asunto</label>
                    <select id="asunto" className="bg-[#050508]/80 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all appearance-none outline-none">
                      <option className="bg-[#0A0A0E]">Invitación a Conferencia</option>
                      <option className="bg-[#0A0A0E]">Propuesta Editorial</option>
                      <option className="bg-[#0A0A0E]">Consultoría y Gestión</option>
                      <option className="bg-[#0A0A0E]">Prensa y Medios</option>
                      <option className="bg-[#0A0A0E]">Otro...</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="mensaje" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold ml-1">Mensaje</label>
                  <textarea id="mensaje" rows={4} className="bg-[#050508]/80 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all resize-none" placeholder="Escribe tu mensaje aquí..."></textarea>
                </div>

                <Button type="button" variant="secondary" className="mt-4 w-full">
                  Enviar Mensaje
                </Button>
              </form>
            </div>
            
          </div>
        </section>

        {/* FOOTER MODULARIZADO */}
        <Footer />
      </div>

      {activeImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white text-3xl font-light focus:outline-none transition-colors"
            onClick={() => setActiveImage(null)}
          >
            ×
          </button>
          
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center">
            <img 
              src={activeImage} 
              alt="Militando Ideas Vista Ampliada" 
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </main>
  );
}