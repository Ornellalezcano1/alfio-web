"use client";

import { useState } from 'react';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import { Button } from '../components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

import { articulosData } from './articulos/data';
import { ArticleCard } from '../components/ui/ArticleCard';
import EditorialCarousel from '../components/ui/EditorialCarousel';
import { ArrowIcon } from '../components/ui/ArrowIcon';
import ContactForm from '../components/ui/ContactForm';

function HeroFuturista() {
  const nodos = [
    { x: 110, y: 245 },
    { x: 280, y: 150 },
    { x: 370, y: 330 },
    { x: 120, y: 580 },
    { x: 340, y: 710 },
    { x: 1070, y: 180 },
    { x: 1290, y: 280 },
    { x: 1130, y: 470 },
    { x: 1320, y: 650 },
    { x: 1040, y: 750 },
  ];

  const conexiones = [
    'M-80 340 Q110 245 280 150 T590 -60',
    'M110 245 Q260 250 370 330 T420 690',
    'M-50 720 Q120 580 340 710 T700 980',
    'M280 150 Q160 430 120 580',
    'M900 -70 Q1070 180 1290 280 T1530 190',
    'M1070 180 Q1200 320 1130 470 T1040 750',
    'M1130 470 Q1260 490 1320 650 T1510 810',
    'M1040 750 Q1240 810 1320 650',
  ];

  return (
    <div className="hero-futurista" aria-hidden="true">
      <div className="hero-base" />

      <div className="hero-aurora hero-aurora-uno" />
      <div className="hero-aurora hero-aurora-dos" />
      <div className="hero-aurora hero-aurora-tres" />

      <div className="hero-grid-escena">
        <div className="hero-grid" />
      </div>

      <div className="hero-orbita-plano hero-orbita-plano-uno">
        <div className="hero-orbita">
          <span className="hero-satelite" />
          <span className="hero-satelite hero-satelite-opuesto" />
        </div>
      </div>

      <div className="hero-orbita-plano hero-orbita-plano-dos">
        <div className="hero-orbita hero-orbita-inversa">
          <span className="hero-satelite" />
        </div>
      </div>

      <svg
        className="hero-red"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient
            id="hero-conexion-gradiente"
            x1="0"
            y1="0"
            x2="1440"
            y2="900"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#6A3FA0" stopOpacity="0.15" />
            <stop offset="0.45" stopColor="#9C86C8" stopOpacity="0.7" />
            <stop offset="1" stopColor="#6a3fa0" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {conexiones.map((conexion, index) => (
          <g key={conexion}>
            <path
              d={conexion}
              stroke="url(#hero-conexion-gradiente)"
              strokeWidth="1"
            />

            <path
              className="hero-impulso"
              d={conexion}
              stroke={index % 2 === 0 ? '#9C86C8' : '#6A3FA0'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="35 1000"
              style={{
                animationDelay: `${index * -1.3}s`,
                animationDuration: `${8 + index * 0.6}s`,
              }}
            />
          </g>
        ))}

        {nodos.map((nodo, index) => (
          <g key={`${nodo.x}-${nodo.y}`}>
            <circle
              cx={nodo.x}
              cy={nodo.y}
              r="12"
              fill="#6A3FA0"
              fillOpacity="0.08"
            />

            <circle
              className="hero-nodo"
              cx={nodo.x}
              cy={nodo.y}
              r={index % 3 === 0 ? '3' : '2'}
              fill={index % 3 === 0 ? '#F2F4F7' : '#9C86C8'}
              style={{ animationDelay: `${index * -0.7}s` }}
            />
          </g>
        ))}
      </svg>

      <div className="hero-polvo">
        {[
          { left: '8%', top: '24%' },
          { left: '17%', top: '68%' },
          { left: '25%', top: '37%' },
          { left: '34%', top: '16%' },
          { left: '41%', top: '79%' },
          { left: '58%', top: '13%' },
          { left: '66%', top: '83%' },
          { left: '74%', top: '32%' },
          { left: '84%', top: '71%' },
          { left: '92%', top: '43%' },
          { left: '12%', top: '86%' },
          { left: '88%', top: '15%' },
        ].map((posicion, index) => (
          <span
            key={index}
            className="hero-particula"
            style={{
              ...posicion,
              animationDelay: `${index * -0.8}s`,
              animationDuration: `${7 + index % 4}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-velo-central" />
      <div className="hero-desvanecido" />

      <style jsx>{`
        .hero-futurista {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          isolation: isolate;
        }

        .hero-base {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              ellipse at 50% 42%,
              rgba(90, 24, 154, 0.16),
              transparent 64%
            ),
            linear-gradient(135deg, #08090f 0%, #100b1c 52%, #08090f 100%);
        }

        .hero-aurora {
          position: absolute;
          border-radius: 50%;
          filter: blur(65px);
          will-change: transform, opacity;
        }

        .hero-aurora-uno {
          width: 65%;
          height: 72%;
          left: -25%;
          top: -12%;
          background: radial-gradient(
            ellipse,
            rgba(106, 63, 160, 0.42),
            rgba(90, 24, 154, 0.13) 48%,
            transparent 72%
          );
          animation: hero-aurora-izquierda 18s ease-in-out infinite alternate;
        }

        .hero-aurora-dos {
          width: 65%;
          height: 85%;
          right: -27%;
          bottom: -26%;
          background: radial-gradient(
            ellipse,
            rgba(124, 58, 237, 0.4),
            rgba(156, 134, 200, 0.1) 48%,
            transparent 72%
          );
          animation: hero-aurora-derecha 22s ease-in-out infinite alternate;
        }

        .hero-aurora-tres {
          width: 50%;
          height: 35%;
          left: 30%;
          top: -24%;
          background: radial-gradient(
            ellipse,
            rgba(156, 134, 200, 0.24),
            transparent 70%
          );
          animation: hero-aurora-superior 16s ease-in-out infinite alternate;
        }

        .hero-grid-escena {
          position: absolute;
          inset: 25% -30% -45%;
          perspective: 600px;
          opacity: 0.24;
          mask-image: linear-gradient(
            to bottom,
            transparent 3%,
            black 45%,
            transparent 90%
          );
          -webkit-mask-image: linear-gradient(
            to bottom,
            transparent 3%,
            black 45%,
            transparent 90%
          );
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(106, 63, 160, 0.38) 1px, transparent 1px),
            linear-gradient(90deg, rgba(106, 63, 160, 0.38) 1px, transparent 1px);
          background-size: 72px 72px;
          transform: rotateX(62deg);
          transform-origin: center;
          animation: hero-grid-avance 12s linear infinite;
        }

        .hero-orbita-plano {
          position: absolute;
          left: 50%;
          top: 49%;
          width: min(115vw, 1500px);
          aspect-ratio: 1;
          opacity: 0.42;
        }

        .hero-orbita-plano-uno {
          transform: translate(-50%, -50%) rotate(-28deg) scaleY(0.42);
        }

        .hero-orbita-plano-dos {
          width: min(100vw, 1300px);
          transform: translate(-50%, -50%) rotate(35deg) scaleY(0.55);
          opacity: 0.25;
        }

        .hero-orbita {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(156, 134, 200, 0.45);
          border-radius: 50%;
          box-shadow:
            0 0 24px rgba(106, 63, 160, 0.05),
            inset 0 0 24px rgba(106, 63, 160, 0.04);
          animation: hero-orbita-giro 36s linear infinite;
        }

        .hero-orbita-inversa {
          border-style: dashed;
          border-color: rgba(106, 63, 160, 0.5);
          animation-direction: reverse;
          animation-duration: 48s;
        }

        .hero-satelite {
          position: absolute;
          top: -4px;
          left: 50%;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #9C86C8;
          box-shadow:
            0 0 12px #9C86C8,
            0 0 26px rgba(106, 63, 160, 0.8);
        }

        .hero-satelite-opuesto {
          top: auto;
          bottom: -4px;
          background: #6A3FA0;
        }

        .hero-red {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0.7;
        }

        .hero-impulso {
          animation: hero-impulso-viaje 10s linear infinite;
        }

        .hero-nodo {
          animation: hero-nodo-brillo 5s ease-in-out infinite;
        }

        .hero-polvo {
          position: absolute;
          inset: 0;
        }

        .hero-particula {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #9C86C8;
          box-shadow: 0 0 10px rgba(156, 134, 200, 0.8);
          animation: hero-particula-flotar 8s ease-in-out infinite;
        }

        .hero-velo-central {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at 50% 48%,
            rgba(8, 9, 15, 0.6) 0%,
            rgba(8, 9, 15, 0.35) 28%,
            transparent 65%
          );
        }

        .hero-desvanecido {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to bottom, rgba(5, 5, 8, 0.35), transparent 24%),
            linear-gradient(to top, #050508, transparent 24%);
        }

        @keyframes hero-aurora-izquierda {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.65;
          }
          100% {
            transform: translate3d(22%, 18%, 0) scale(1.12);
            opacity: 1;
          }
        }

        @keyframes hero-aurora-derecha {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.75;
          }
          100% {
            transform: translate3d(-20%, -15%, 0) scale(1.15);
            opacity: 1;
          }
        }

        @keyframes hero-aurora-superior {
          0% {
            transform: translate3d(-12%, 0, 0);
            opacity: 0.45;
          }
          100% {
            transform: translate3d(22%, 35%, 0);
            opacity: 0.9;
          }
        }

        @keyframes hero-grid-avance {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 0 72px;
          }
        }

        @keyframes hero-orbita-giro {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes hero-impulso-viaje {
          from {
            stroke-dashoffset: 1035;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes hero-nodo-brillo {
          0%, 100% {
            opacity: 0.35;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes hero-particula-flotar {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.2;
          }
          50% {
            transform: translate3d(8px, -22px, 0);
            opacity: 0.85;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-aurora,
          .hero-grid,
          .hero-orbita,
          .hero-impulso,
          .hero-nodo,
          .hero-particula {
            animation: none;
            will-change: auto;
          }
        }
      `}</style>
    </div>
  );
}

function HeroMobile() {
  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none md:hidden"
      aria-hidden="true"
      style={{
        background:
          'radial-gradient(ellipse at 0% 25%, rgba(106,63,160,0.18), transparent 65%), radial-gradient(ellipse at 100% 75%, rgba(85,37,128,0.15), transparent 65%), linear-gradient(160deg, #110a21 0%, #08090f 50%, #190d2b 100%)',
      }}
    >
      {/* Trama tecnológica */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
          'linear-gradient(rgba(156,134,200,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(156,134,200,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Primera órbita */}
      <div className="absolute left-1/2 top-[44%] w-[125%] aspect-square -translate-x-1/2 -translate-y-1/2 rotate-[-30deg] scale-y-[0.65] opacity-60">
        <div
          className="absolute inset-0 rounded-full border border-[#9C86C8]/50 animate-spin motion-reduce:animate-none"
          style={{ animationDuration: '24s' }}
        >
          <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#9C86C8] shadow-[0_0_15px_#9C86C8]" />

          <span className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#9C86C8] shadow-[0_0_12px_#6A3FA0]" />
        </div>
      </div>

      {/* Segunda órbita */}
      <div className="absolute left-1/2 top-[56%] w-[140%] aspect-square -translate-x-1/2 -translate-y-1/2 rotate-[35deg] scale-y-[0.55] opacity-60">
        <div
          className="absolute inset-0 rounded-full border border-dashed border-[#6A3FA0]/50 animate-spin motion-reduce:animate-none"
          style={{
            animationDuration: '32s',
            animationDirection: 'reverse',
          }}
        >
          <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#9C86C8] shadow-[0_0_15px_#6A3FA0]" />
        </div>
      </div>

      {/* Conexiones verticales */}
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        viewBox="0 0 400 800"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-20 200 Q45 110 120 100 M120 100 Q40 260 30 380 T75 610 L115 740 M430 170 Q330 180 365 340 T325 650 L265 810"
          stroke="#9C86C8"
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        <path
          className="motion-reduce:hidden"
          d="M120 100 Q40 260 30 380 T75 610 L115 740 M430 170 Q330 180 365 340 T325 650 L265 810"
          stroke="#9C86C8"
          strokeOpacity="0.8"
          strokeWidth="1.5"
          strokeDasharray="18 192"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-420"
            dur="12s"
            repeatCount="indefinite"
          />
        </path>

        <g fill="#9C86C8">
          <circle cx="120" cy="100" r="3" />
          <circle cx="30" cy="380" r="2.5" />
          <circle cx="75" cy="610" r="3" />
          <circle cx="115" cy="740" r="2" />
          <circle cx="365" cy="340" r="3" />
          <circle cx="325" cy="650" r="2.5" />
        </g>
      </svg>

      {/* Contraste detrás del texto */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8,9,15,0.4), transparent 75%)',
        }}
      />

      {/* Unión con la siguiente sección */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050508] to-transparent" />
    </div>
  );
}

export default function Home() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Top 3 recent articles from shared articulosData
  const recentArticles = articulosData.slice(0, 3);

  return (
    <main className="home-page min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">

      {/* --- HEADER --- */}
      <Header />

      {/* --- LAYER 1: AMBIENT BACKGROUND GLOW --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div
          className="absolute top-[-10%] right-[-10%] w-[75%] h-[75%] bg-[#6A3FA0]/15 rounded-full blur-[180px] opacity-80"
          style={{ animation: 'mesh-1 30s ease-in-out infinite alternate' }}
        ></div>
        <div
          className="absolute bottom-[-15%] left-[-15%] w-[85%] h-[85%] bg-[#9C86C8]/15 rounded-full blur-[200px] opacity-70"
          style={{ animation: 'mesh-2 35s ease-in-out infinite alternate-reverse' }}
        ></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 block">

        {/* 1. HERO RESPONSIVE */}
        <section className="relative min-h-[100svh] md:min-h-[92vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-28 pb-10 md:pb-16">

          {/* Fondo de escritorio */}
          <div className="hidden md:block" aria-hidden="true">
            <HeroFuturista />
          </div>

          {/* Fondo de celular */}
          <HeroMobile />

          <div className="relative z-10 w-full min-w-0 max-w-4xl flex flex-col items-center text-center pointer-events-auto">

            {/* Badge */}
            <div className="relative max-w-full mb-6 md:mb-8 flex justify-center items-center animate-in fade-in slide-in-from-bottom-3 duration-500">
              <div className="absolute inset-0 rounded-full border border-[#6A3FA0] animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-30"></div>

              <div className="relative max-w-full px-3 sm:px-5 py-2 rounded-full border border-[#6A3FA0]/70 bg-[#6A3FA0]/10 backdrop-blur-[12px] shadow-[0_0_20px_rgba(106,63,160,0.25)] flex justify-center items-center">
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.3em] font-sans font-medium text-[#F2F4F7] leading-relaxed">
                  IDEAS QUE INSPIRAN LA ACCIÓN POLÍTICA
                </span>
              </div>
            </div>

            {/* Título */}
            <h1 className="font-heading text-[clamp(2.25rem,10.5vw,4rem)] md:text-7xl lg:text-[7.5rem] font-bold mb-6 md:mb-8 tracking-tight uppercase leading-[0.95] text-white drop-shadow-[0_0_25px_rgba(106,63,160,0.3)] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              ALFIO ACOSTA
            </h1>

            {/* Presentación */}
            <p className="text-[15px] sm:text-base md:text-xl text-[#e5e4e2]/90 font-sans font-light leading-relaxed tracking-wide max-w-3xl mb-8 md:mb-12 drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)] animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300">
              <span className="block mb-4 sm:inline sm:mb-0">
                Ideas para entender el presente, intervenir en la realidad y construir el futuro.
              </span>
              <br className="hidden sm:block" />
              <br className="hidden sm:block" />
              Sociólogo y politólogo. Analizo el presente desde la teoría política y la sociología y participo activamente en la práctica política y en el debate público argentino.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-5 w-full max-w-sm sm:max-w-none sm:w-auto relative z-20 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-450">
              <Button href="/sobre-mi" variant="primary" size="md" icon>
                Explorar trayectoria
              </Button>

              <Button href="/contacto" variant="secondary" size="md">
                Contactar
              </Button>
            </div>
          </div>
        </section>

        {/* --- CARRUSEL EDITORIAL DE CONTENIDOS DESTACADOS --- */}
        <EditorialCarousel />

        {/* --- 2. ARTÍCULOS RECIENTES --- */}
        <section id="editorial" className="py-14 md:py-24 bg-[#050508] text-white px-4 sm:px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-16 gap-4 md:gap-6">
              <div>
                <span className="text-[#6A3FA0] font-bold uppercase tracking-tighter text-sm mb-2 block">
                  Pensamiento
                </span>
                <h2 className="font-heading text-[clamp(1.35rem,6.8vw,1.875rem)] md:text-5xl font-bold text-white">
                  Artículos Recientes
                </h2>
              </div>

              <Button href="/articulos" variant="secondary" className="scale-90 origin-left md:origin-right">
                Ver todos los textos
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {recentArticles.map((articulo) => (
                <ArticleCard key={articulo.id} articulo={articulo} />
              ))}
            </div>
          </div>
        </section>

        {/* --- 3. EL LIBRO (OBRA DESTACADA) --- */}
        <section id="libro" className="py-14 md:py-24 relative overflow-hidden px-4 sm:px-6 bg-[#0A0A0E]/90 backdrop-blur-md border-y border-white/5">
          <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16">

            {/* Book Cover Image */}
            <div className="w-full max-w-[260px] md:max-w-none md:w-[35%] aspect-[2/3] relative rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.9)] group hover:shadow-[0_0_60px_rgba(106,63,160,0.3)] transition-all duration-500 overflow-hidden border border-white/10 md:rotate-y-[0deg] transform-style-3d perspective-[1000px]">
              <Image
                src="/Tapa_libro.jpg"
                alt="Portada del libro: Raúl Alfonsín y los intelectuales"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>

            {/* Book Info */}
            <div className="w-full md:w-[65%]">
              <span className="text-[#6A3FA0] font-bold tracking-widest text-xs uppercase mb-4 block">
                Obra Destacada
              </span>

              <h2 className="font-heading text-3xl md:text-6xl lg:text-[4.5rem] font-bold mb-2 text-white leading-[1.05] tracking-tight drop-shadow-xl flex flex-col items-start gap-1">
                <span>Raúl Alfonsín</span>
                <span className="text-2xl md:text-5xl text-[#e5e4e2]/60 font-light tracking-wide">
                  y los intelectuales
                </span>
              </h2>

              <div className="w-12 h-1 bg-gradient-to-r from-[#6A3FA0] to-[#6a3fa0] mb-8 rounded-full"></div>

              <div className="text-base md:text-xl text-[#e5e4e2]/80 mb-6 md:mb-12 font-sans font-light max-w-2xl leading-relaxed drop-shadow-md space-y-4">
                <p>
                  La obra propone una mirada profunda y original sobre el pensamiento político de Raúl Alfonsín, centrada en su vínculo con los intelectuales y en el análisis del histórico discurso de Parque Norte.
                </p>

                <div className="pt-4 border-t border-white/10 space-y-2 text-sm text-[#e5e4e2]/60">
                  <p>
                    <strong className="text-white">Prólogo:</strong> Martín Diego Farrell
                  </p>
                  <p>
                    <strong className="text-white">Estudio preliminar:</strong> Fabián Bosoer
                  </p>
                  <p>
                    <strong className="text-white">Editorial:</strong> Editorial de la Universidad Nacional de Córdoba (UNC) y EUDEBA
                  </p>
                </div>
              </div>

              <Button href="/libros" variant="secondary" className="md:mt-8">
                Adquirir Ejemplar
              </Button>
            </div>
          </div>
        </section>

        {/* --- 4. NOTICIAS Y NOVEDADES --- */}
        <section id="noticias" className="py-14 md:py-24 bg-[#0B0C10] px-4 sm:px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#6A3FA0]/5 to-transparent pointer-events-none"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-16 gap-6">
              <div>
                <span className="text-[#6A3FA0] font-bold uppercase tracking-tighter text-sm mb-2 block">
                  Actualidad
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-bold text-white">
                  Noticias y Novedades
                </h2>
              </div>
            </div>

            <div className="relative group">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#6A3FA0]/10 to-transparent blur-[80px] rounded-[3rem] opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

              <a
                href="https://www.rosario3.com/politica/alfonsin-milei-y-dos-formas-opuestas-de-entender-la-libertad-20260424-0008.html"
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 hover:border-[#6A3FA0]/40 rounded-[2.5rem] p-8 md:p-12 transition-all duration-500 overflow-hidden group/card shadow-[0_0_40px_rgba(0,0,0,0.5)]"
              >
                {/* Decorative inner gradient */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#6A3FA0]/5 to-transparent pointer-events-none"></div>

                {/* Content */}
                <div className="flex-1 z-10 relative w-full">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full border border-[#6A3FA0]/40 bg-[#6A3FA0]/10 text-[#6A3FA0] text-[10px] uppercase tracking-widest font-bold">
                      Destacado
                    </span>
                    <span className="text-[#e5e4e2]/40 text-xs font-light tracking-widest uppercase">
                      Análisis de Opinión
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-[1.2] group-hover/card:text-[#F2F4F7] transition-colors max-w-3xl">
                    Alfonsín, Milei y dos formas opuestas de entender la libertad
                  </h3>

                  <p className="text-[#e5e4e2]/60 text-base md:text-lg font-light mb-10 max-w-2xl leading-relaxed">
                    Columna de opinión que analiza y contrasta las visiones históricas de la libertad y la democracia representativa frente a las propuestas actuales.
                  </p>

                  <div className="inline-flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover/card:border-[#6A3FA0] group-hover/card:bg-[#6A3FA0] group-hover/card:text-white text-[#6A3FA0] transition-all duration-300 shadow-[0_0_15px_rgba(106,63,160,0)] group-hover/card:shadow-[0_0_20px_rgba(106,63,160,0.4)]">
                      <ArrowIcon direction="up-right" className="h-5 w-5" />
                    </div>
                    <span className="text-white/70 group-hover/card:text-white font-bold uppercase tracking-widest text-xs transition-colors">
                      Leer en Rosario3
                    </span>
                  </div>
                </div>

                {/* Visual Element / Abstraction */}
                <div className="hidden md:flex w-1/3 aspect-square relative items-center justify-center shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#6A3FA0]/10 to-transparent rounded-full blur-2xl"></div>
                  <div className="w-48 h-48 rounded-full border border-white/5 border-t-[#6A3FA0]/60 border-l-[#6A3FA0]/30 animate-[spin_8s_linear_infinite]"></div>
                  <div className="absolute w-32 h-32 rounded-full border border-white/10 border-b-[#6A3FA0]/80 animate-[spin_12s_linear_infinite_reverse]"></div>
                  <div className="absolute w-16 h-16 bg-[#6A3FA0]/20 backdrop-blur-sm rounded-full shadow-[0_0_30px_rgba(106,63,160,0.3)]"></div>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* --- 5. MILITANDO IDEAS --- */}
        <section id="militando-ideas" className="py-24 bg-[#050508] text-white px-4 sm:px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#6A3FA0] font-bold uppercase tracking-tighter text-sm mb-4 block">
                Compromiso en Acción
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-8">
                Militando Ideas
              </h2>
              <p className="text-xl md:text-2xl text-[#e5e4e2]/80 font-sans font-light italic leading-relaxed">
                &quot;La política necesita ideas, pero también requiere compromiso con la realidad para transformarla y moldear al futuro.&quot;
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  onClick={() => setActiveImage(`/Militando_Ideas_${item}.jpeg`)}
                  className="aspect-square bg-[#0A0A0E] rounded-2xl border border-white/5 flex items-center justify-center group overflow-hidden relative shadow-[0_0_20px_rgba(0,0,0,0.3)] hover:border-[#6A3FA0]/40 transition-all duration-300 cursor-pointer"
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
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CONTACT SECTION (FORM) */}
        <section id="contacto" className="py-12 md:py-32 relative overflow-hidden px-4 sm:px-6 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#130724] via-[#050508] to-[#050508] border-t border-white/5">
          <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Contact Text */}
            <div className="text-left">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-8 h-[2px] bg-[#6A3FA0]"></div>
                <span className="text-[#6A3FA0] font-bold tracking-widest text-xs uppercase">
                  Contacto Directo
                </span>
              </div>

              <h2 className="font-heading text-3xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                Hablemos
              </h2>

              <p className="text-lg md:text-xl text-[#e5e4e2]/70 mb-10 font-light max-w-lg leading-relaxed">
                Ya sea para debatir sobre políticas públicas, invitaciones académicas o plantear un nuevo proyecto de gestión, mi buzón siempre está abierto.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-5 text-[#e5e4e2]/80 group">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#6A3FA0]/20 group-hover:border-[#6A3FA0]/50 transition-all duration-300">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/40 font-bold mb-1">
                      Emails Institucionales
                    </p>
                    <div className="flex flex-col">
                      <a
                        href="mailto:alfiogacosta@gmail.com"
                        className="text-base font-medium hover:text-[#6A3FA0] transition-colors"
                      >
                        alfiogacosta@gmail.com
                      </a>
                      <a
                        href="mailto:alfioacosta@mi.unc.edu.ar"
                        className="text-base font-medium hover:text-[#6A3FA0] transition-colors"
                      >
                        alfioacosta@mi.unc.edu.ar
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-[#e5e4e2]/80 group mt-4">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#25D366]/20 group-hover:border-[#25D366]/50 transition-all duration-300">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" />
                      <path d="M8.5 8.1c.3-.3.7-.3 1-.1l.9 1.5c.1.3 0 .5-.3.9-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-.7c.2-.2.5-.2.8-.1l1.5.8c.3.2.3.6.2.9-.3.8-1 1.2-1.8 1.2-2.4-.2-5.3-2.9-5.9-5.2-.2-.8-.1-1.4.1-1.9Z" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/40 font-bold mb-1">
                      WhatsApp
                    </p>
                    <a
                      href="https://wa.me/5493512170039"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium hover:text-[#25D366] transition-colors"
                    >
                      +54 351 2170039
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#0A0A0E]/60 backdrop-blur-2xl border border-white/10 p-8 md:p-10 rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <ContactForm />
            </div>

          </div>
        </section>

        {/* FOOTER MODULARIZADO */}
        <Footer />
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-[200] md:z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          {/* Close button */}
          <button
            type="button"
            aria-label="Cerrar fotografía"
            className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white md:top-6 md:right-6 md:h-auto md:w-auto md:border-0 md:bg-transparent md:text-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            onClick={() => setActiveImage(null)}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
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
