"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Image from 'next/image';

interface LightboxImage {
  src: string;
  alt: string;
}

const TRAJECTORY_CONCEPTS = [
  {
    id: 'teoria',
    label: 'Teoría Política',
    className: 'concepto-teoria',
    path: 'M120 90 V135 Q120 145 130 145 H175 Q185 145 185 155 V175'
  },
  {
    id: 'sociologia',
    label: 'Sociología',
    className: 'concepto-sociologia',
    path: 'M360 90 V135 Q360 145 350 145 H305 Q295 145 295 155 V175'
  },
  {
    id: 'debate',
    label: 'Debate Público',
    className: 'concepto-debate',
    path: 'M365 260 V290 Q365 300 375 300 H395 Q405 300 405 310 V325'
  },
  {
    id: 'democracia',
    label: 'Democracia',
    className: 'concepto-democracia',
    path: 'M240 260 V395'
  },
  {
    id: 'investigacion',
    label: 'Investigación',
    className: 'concepto-investigacion',
    path: 'M115 260 V290 Q115 300 105 300 H85 Q75 300 75 310 V325'
  },
];

function GraficoIdentidad() {
  return (
    <div
      className="identidad-grafico"
      role="group"
      aria-label="Alfio Acosta y sus áreas de trabajo"
    >
      <div className="identidad-trama" aria-hidden="true" />
      <div className="identidad-resplandor" aria-hidden="true" />

      <div className="identidad-esquina esquina-superior" aria-hidden="true" />
      <div className="identidad-esquina esquina-inferior" aria-hidden="true" />

      <svg
        className="identidad-conexiones"
        viewBox="0 0 480 460"
        fill="none"
        aria-hidden="true"
      >
        {TRAJECTORY_CONCEPTS.map((concepto, index) => (
          <g key={concepto.id}>
            <path
              d={concepto.path}
              stroke="#6A3FA0"
              strokeOpacity="0.22"
              strokeWidth="1"
            />

            <path
              className="identidad-pulso"
              d={concepto.path}
              stroke="#9C86C8"
              strokeWidth="1.5"
              style={{ animationDelay: `${index * 3}s` }}
            />
          </g>
        ))}

        <path
          d="M25 180 H45 V280 H25 M455 180 H435 V280 H455"
          stroke="#6A3FA0"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        <path
          d="M170 115 H310 M170 345 H310"
          stroke="#6A3FA0"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="2 7"
        />

        <g fill="#9C86C8">
          <rect x="182" y="172" width="6" height="6" rx="1" />
          <rect x="292" y="172" width="6" height="6" rx="1" />
          <rect x="362" y="257" width="6" height="6" rx="1" />
          <rect x="237" y="257" width="6" height="6" rx="1" />
          <rect x="112" y="257" width="6" height="6" rx="1" />
        </g>
      </svg>

      <div className="identidad-nucleo">
        <div className="identidad-luz-superior" aria-hidden="true">
          <span />
        </div>

        <div className="identidad-marca" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <h2 className="identidad-nombre">
          ALFIO ACOSTA
        </h2>

        <p className="identidad-origen">
          Santiago del Estero — Córdoba
        </p>

        <div className="identidad-linea-inferior" aria-hidden="true" />
      </div>

      {TRAJECTORY_CONCEPTS.map((concepto, index) => (
        <div
          key={concepto.id}
          className={`identidad-concepto ${concepto.className}`}
          style={{ animationDelay: `${index * 3}s` }}
        >
          <span className="concepto-indicador" aria-hidden="true" />
          <span>{concepto.label}</span>
          <span className="concepto-resalte" aria-hidden="true" />
        </div>
      ))}

      <style jsx>{`
        .identidad-grafico {
          position: relative;
          width: 100%;
          aspect-ratio: 480 / 460;
          isolation: isolate;
        }

        .identidad-trama {
          position: absolute;
          inset: 4%;
          z-index: 0;
          pointer-events: none;
          background-image: radial-gradient(
            rgba(156, 134, 200, 0.22) 0.8px,
            transparent 0.8px
          );
          background-size: 20px 20px;
          mask-image: radial-gradient(
            ellipse at center,
            black 5%,
            transparent 72%
          );
          -webkit-mask-image: radial-gradient(
            ellipse at center,
            black 5%,
            transparent 72%
          );
        }

        .identidad-resplandor {
          position: absolute;
          inset: 15% 0;
          z-index: 0;
          pointer-events: none;
          background: radial-gradient(
            ellipse at center,
            rgba(106, 63, 160, 0.13),
            rgba(90, 24, 154, 0.04) 45%,
            transparent 72%
          );
        }

        .identidad-esquina {
          position: absolute;
          width: 26px;
          height: 26px;
          pointer-events: none;
          opacity: 0.45;
        }

        .esquina-superior {
          left: 3%;
          top: 5%;
          border-left: 1px solid #6A3FA0;
          border-top: 1px solid #6A3FA0;
        }

        .esquina-inferior {
          right: 3%;
          bottom: 5%;
          border-right: 1px solid #6A3FA0;
          border-bottom: 1px solid #6A3FA0;
        }

        .identidad-conexiones {
          position: absolute;
          inset: 0;
          z-index: 1;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .identidad-pulso {
          opacity: 0;
          animation: identidad-conexion 15s ease-in-out infinite;
        }

        .identidad-nucleo {
          position: absolute;
          left: 15%;
          right: 15%;
          top: 38%;
          height: 19%;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(106, 63, 160, 0.38);
          border-radius: 14px;
          background: linear-gradient(
            135deg,
            #161020 0%,
            #0d0b14 55%,
            #110d1c 100%
          );
          box-shadow:
            0 18px 50px rgba(0, 0, 0, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.03);
        }

        .identidad-luz-superior {
          position: absolute;
          top: -1px;
          left: 12%;
          right: 12%;
          height: 2px;
          overflow: hidden;
          border-radius: 2px;
          pointer-events: none;
        }

        .identidad-luz-superior span {
          display: block;
          height: 100%;
          width: 35%;
          background: linear-gradient(
            90deg,
            transparent,
            #9C86C8,
            transparent
          );
          animation: identidad-luz 6s ease-in-out infinite;
        }

        .identidad-marca {
          position: absolute;
          left: 14px;
          top: 12px;
          display: flex;
          gap: 3px;
          pointer-events: none;
        }

        .identidad-marca span {
          width: 3px;
          height: 3px;
          border-radius: 1px;
          background: rgba(156, 134, 200, 0.45);
        }

        .identidad-marca span:first-child {
          background: #9C86C8;
        }

        .identidad-nombre {
          margin: 0;
          padding: 0 10px;
          color: #fff;
          font-family: inherit;
          font-size: clamp(19px, 4.6vw, 30px);
          line-height: 1.1;
          font-weight: 700;
          letter-spacing: 0.045em;
          text-align: center;
        }

        .identidad-origen {
          margin: 8px 0 0;
          padding: 0 8px;
          color: #9C86C8;
          font-size: clamp(7px, 1.5vw, 9px);
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: 0.15em;
          text-align: center;
          text-transform: uppercase;
        }

        .identidad-linea-inferior {
          position: absolute;
          left: 42%;
          right: 42%;
          bottom: -1px;
          height: 2px;
          background: #6A3FA0;
          pointer-events: none;
        }

        .identidad-concepto {
          position: absolute;
          z-index: 4;
          height: 11%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 9px;
          border: 1px solid rgba(156, 134, 200, 0.2);
          border-radius: 9px;
          background: #0e0d15;
          color: rgba(229, 228, 226, 0.85);
          font-size: clamp(9px, 2.1vw, 12px);
          line-height: 1.3;
          font-weight: 500;
          white-space: nowrap;
          animation-delay: 0s;
        }

        .concepto-indicador {
          width: 4px;
          height: 4px;
          flex-shrink: 0;
          border-radius: 1px;
          background: #6A3FA0;
        }

        .concepto-resalte {
          position: absolute;
          inset: -1px;
          border: 1px solid rgba(156, 134, 200, 0.8);
          border-radius: inherit;
          background: rgba(106, 63, 160, 0.08);
          opacity: 0;
          pointer-events: none;
          animation: identidad-conexion 15s ease-in-out infinite;
          animation-delay: inherit;
        }

        .concepto-teoria {
          left: 10%;
          top: 8.5%;
          width: 30%;
        }

        .concepto-sociologia {
          right: 10%;
          top: 8.5%;
          width: 30%;
        }

        .concepto-investigacion {
          left: 1%;
          top: 71%;
          width: 30%;
        }

        .concepto-debate {
          right: 1%;
          top: 71%;
          width: 30%;
        }

        .concepto-democracia {
          left: 35%;
          top: 86%;
          width: 30%;
        }

        @keyframes identidad-conexion {
          0%, 2%, 23%, 100% {
            opacity: 0;
          }
          6%, 17% {
            opacity: 1;
          }
        }

        @keyframes identidad-luz {
          0%, 10% {
            transform: translateX(-110%);
            opacity: 0;
          }
          25% {
            opacity: 1;
          }
          75% {
            opacity: 1;
          }
          90%, 100% {
            transform: translateX(390%);
            opacity: 0;
          }
        }

        @media (min-width: 1024px) {
          .identidad-nombre {
            font-size: clamp(22px, 2.5vw, 30px);
          }

          .identidad-concepto {
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .identidad-pulso,
          .concepto-resalte,
          .identidad-luz-superior span {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default function SobreMi() {
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const openLightbox = (images: LightboxImage[], index: number, event: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxImages(null);
    setLightboxIndex(0);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  }, []);

  const nextImage = useCallback(() => {
    if (!lightboxImages) return;
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
  }, [lightboxImages]);

  const prevImage = useCallback(() => {
    if (!lightboxImages) return;
    setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
  }, [lightboxImages]);

  // Lock background scroll & handle Keyboard navigation
  useEffect(() => {
    if (!lightboxImages) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxImages, closeLightbox, nextImage, prevImage]);

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextImage();
      else prevImage();
    }
    touchStartX.current = null;
  };

  // Milestone Image Arrays
  const hito01Images: LightboxImage[] = [
    { src: "/linea-del-tiempo/01- Orígenes y Trayectoria social A.jpg", alt: "Orígenes y trayectoria social en Santiago del Estero" },
    { src: "/linea-del-tiempo/01- Orígenes y Trayectoria social- B.JPG", alt: "Comunidad e interior de Santiago del Estero" }
  ];

  const hito02Images: LightboxImage[] = [
    { src: "/linea-del-tiempo/02- trayectoria Educativa A.jpg", alt: "Trayectoria educativa primaria" },
    { src: "/linea-del-tiempo/02- trayectoria Educativa B.jpg", alt: "Formación secundaria en Oratorio Don Bosco" },
    { src: "/linea-del-tiempo/02- trayectoria Educativa C.jpg", alt: "Escuela de Comercio Antenor Ferreira" }
  ];

  const hito03Images: LightboxImage[] = [
    { src: "/linea-del-tiempo/03 trayectoria Universitaria A.jpg", alt: "Vida e investigación universitaria UNC" },
    { src: "/linea-del-tiempo/03 trayectoria Universitaria D.jpg", alt: "Debate académico e investigación" },
    { src: "/linea-del-tiempo/03 trayectoria Universitaria E.JPG", alt: "Licenciaturas en la UNC" }
  ];

  const hito04Images: LightboxImage[] = [
    { src: "/linea-del-tiempo/04 trayectoria Académica B.jpg", alt: "Trayectoria Académica e investigación" }
  ];

  const hito05Images: LightboxImage[] = [
    { src: "/linea-del-tiempo/05 trayectoria Política B.JPG", alt: "Militancia y encuentro político" },
    { src: "/linea-del-tiempo/05 trayectoria Política C.JPG", alt: "Actividad en Franja Morada" }
  ];

  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">
      {!lightboxImages && <Header />}

      {/* --- LAYER 1: BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#6A3FA0]/10 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
        <div className="absolute bottom-[-25%] left-[-15%] w-[90%] md:w-[70%] h-[90%] md:h-[70%] bg-[#9C86C8]/10 rounded-full blur-[200px] opacity-70" style={{ animation: 'mesh-2 45s ease-in-out infinite alternate-reverse' }}></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 block pt-40 pb-10 md:pb-24 px-4 sm:px-6 max-w-6xl mx-auto">

        {/* Intro Hero with Open Integrated Abstract Graphic */}
        <section className="mb-28 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mb-6 px-5 py-1.5 rounded-full border border-[#6A3FA0]/60 bg-[#6A3FA0]/10 backdrop-blur-[12px] shadow-[0_0_20px_rgba(106,63,160,0.25)] inline-flex justify-center items-center">
              <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#F2F4F7]">
                Una trayectoria guiada por los sueños y el esfuerzo
              </span>
            </div>
            <h1 className="font-heading text-3xl md:text-6xl font-bold mb-8 tracking-tight text-white leading-[1.05]">
              Identidad, <br />
              <span className="text-[#9C86C8] drop-shadow-[0_0_15px_rgba(156,134,200,0.4)]">Teoría y Acción</span>
            </h1>
            <p className="text-lg md:text-xl text-[#e5e4e2]/90 font-light leading-relaxed mb-6 border-l-2 border-[#6A3FA0] pl-6 bg-[#6A3FA0]/5 py-3 rounded-r-2xl">
              Soy Alfio Germán Acosta. Mi trabajo se desarrolla en la intersección entre la historia, la teoría política y sociológica, la investigación académica, la práctica política y la participación en el debate público.
            </p>
            <p className="text-base md:text-lg text-[#e5e4e2]/65 font-light leading-relaxed">
              Escribo sobre democracia, instituciones, liberalismo, republicanismo y cultura política en distintos medios del país; y desarrollo mi actividad académica en la Universidad Nacional de Córdoba.
            </p>
          </div>

          {/* Gráfico de identidad y áreas de trabajo */}
          <div className="flex-1 w-full max-w-lg relative animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <GraficoIdentidad />
          </div>
        </section>

        {/* Trayectorias - Línea del Tiempo */}
        <section className="mb-0 md:mb-24">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.25em] mb-3 block">Recorrido Vital & Profesional</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
              Mi <span className="text-[#9C86C8] drop-shadow-[0_0_10px_rgba(156,134,200,0.3)]">trayectoria</span>
            </h2>
            <p className="text-[#e5e4e2]/60 font-light text-base md:text-lg max-w-2xl mx-auto">
              Un recorrido dinámico a través de mis orígenes, educación, formación de grado, investigación académica y compromiso cívico-laboral.
            </p>
          </div>

          {/* Una única línea central */}
          <div className="timeline relative max-w-5xl mx-auto md:px-4 before:absolute before:inset-y-0 before:left-4 md:before:left-1/2 before:w-[2px] before:bg-gradient-to-b before:from-[#6A3FA0] before:via-[#6a3fa0] before:to-[#6A3FA0]/20 before:-translate-x-1/2">

            {/* Item 1: Orígenes */}
            <div className="relative mb-16 flex flex-col md:flex-row items-start md:items-center group">
              <div className="nodo-trayectoria absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-[#0B0C10] border border-[#6A3FA0] text-[#6A3FA0] group-hover:bg-[#6A3FA0] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>

              <div className="w-full md:w-1/2 pl-14 md:pl-0 md:pr-14 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-xl relative overflow-hidden">
                  <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Santiago del Estero</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Orígenes y Trayectoria Social</h4>
                  <p className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base mb-4">
                    Nací el 18 de febrero en la localidad de La Bajada, departamento Alberdi, en el interior de Santiago del Estero, a 200 kilómetros de la capital provincial.
                  </p>

                  {/* Galería 01 con Lightbox */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {hito01Images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => openLightbox(hito01Images, idx, e)}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 group/img cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
                        aria-label={`Ampliar imagen ${idx + 1} de Orígenes`}
                      >
                        <Image src={img.src} alt={img.alt} fill className="object-cover object-center group-hover/img:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
                        <div className="absolute inset-0 bg-[#6A3FA0]/0 group-hover/img:bg-[#6A3FA0]/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-3 py-2 rounded-full text-white text-xs">Ampliar</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 2: Educativa */}
            <div className="relative mb-16 flex flex-col md:flex-row-reverse items-start md:items-center group">
              <div className="nodo-trayectoria absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-[#0B0C10] border border-[#6A3FA0] text-[#6A3FA0] group-hover:bg-[#6A3FA0] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>

              <div className="w-full md:w-1/2 pl-14 md:pl-14 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-xl relative overflow-hidden">
                  <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Formación Inicial</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Educativa</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-2 mb-4">
                    <p>Realicé mis estudios primarios en la Escuela Nº 874 en Estero (a 6 km de La Bajada). La EGB3 la completé en el Colegio San Benito (La Salle, Santos Lugares).</p>
                    <p>Completé la escuela secundaria en el Oratorio Don Bosco y finalicé en la Escuela de Comercio Antenor Ferreira de Santiago del Estero.</p>
                  </div>

                  {/* Galería 02 con Lightbox */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {hito02Images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => openLightbox(hito02Images, idx, e)}
                        className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group/img cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
                        aria-label={`Ampliar imagen ${idx + 1} de Formación`}
                      >
                        <Image src={img.src} alt={img.alt} fill className="object-cover object-top group-hover/img:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 33vw, 15vw" />
                        <div className="absolute inset-0 bg-[#6A3FA0]/0 group-hover/img:bg-[#6A3FA0]/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-[10px]">Ampliar</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 3: Universitaria */}
            <div className="relative mb-16 flex flex-col md:flex-row items-start md:items-center group">
              <div className="nodo-trayectoria absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-[#0B0C10] border border-[#6A3FA0] text-[#6A3FA0] group-hover:bg-[#6A3FA0] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>

              <div className="w-full md:w-1/2 pl-14 md:pl-0 md:pr-14 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-xl relative overflow-hidden">
                  <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Córdoba — Grado</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Universitaria</h4>
                  <p className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base mb-4">
                    Formación en Córdoba gracias a la Residencia Universitaria Salesiana (RUS). Licenciatura en <strong className="text-white">Sociología</strong> (calificación 9) y <strong className="text-white">Ciencia Política</strong> (calificación 10 con recomendación de publicación) en la Universidad Nacional de Córdoba.
                  </p>

                  {/* Galería 03 con Lightbox */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {hito03Images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => openLightbox(hito03Images, idx, e)}
                        className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group/img cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
                        aria-label={`Ampliar imagen ${idx + 1} de Trayectoria Universitaria`}
                      >
                        <Image src={img.src} alt={img.alt} fill className="object-cover object-top group-hover/img:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 33vw, 15vw" />
                        <div className="absolute inset-0 bg-[#6A3FA0]/0 group-hover/img:bg-[#6A3FA0]/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-[10px]">Ampliar</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 4: Académica */}
            <div className="relative mb-16 flex flex-col md:flex-row-reverse items-start md:items-center group">
              <div className="nodo-trayectoria absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-[#0B0C10] border border-[#6A3FA0] text-[#6A3FA0] group-hover:bg-[#6A3FA0] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-mono font-bold text-sm">
                04
              </div>

              <div className="w-full md:w-1/2 pl-14 md:pl-14 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-xl relative overflow-hidden">
                  <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Posgrado e Investigación</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Académica</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-2 mb-4">
                    <p>Doctorando en Ciencia Política en el Centro de Estudios Avanzados (CEA) de la UNC.</p>
                    <p>Investigador en Teoría Política Moderna y Autor del libro <em>Raúl Alfonsín y los intelectuales</em>. Publicaciones en Revista Estudios (CEA) y Todo es Historia.</p>
                    <p>Recibí una mención especial por el trabajo titulado <em>Protección del medio ambiente</em>, presentado en el Seminario Internacional de Derecho Penal del Riesgo, organizado por la cátedra A de Derecho Penal II de la Facultad de Derecho y Ciencias Sociales de la Universidad Nacional de Córdoba.</p>
                    <p>He realizado y continúo realizando diversos cursos de grado y posgrado en distintas instituciones académicas del país.</p>
                  </div>

                  {/* Imagen 04 con Lightbox */}
                  <div className="pt-2">
                    {hito04Images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => openLightbox(hito04Images, idx, e)}
                        className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 group/img cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
                        aria-label="Ampliar imagen de Trayectoria Académica"
                      >
                        <Image src={img.src} alt={img.alt} fill className="object-cover object-center group-hover/img:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 40vw" />
                        <div className="absolute inset-0 bg-[#6A3FA0]/0 group-hover/img:bg-[#6A3FA0]/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-3 py-2 rounded-full text-white text-xs">Ampliar</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 5: Política */}
            <div className="relative mb-16 flex flex-col md:flex-row items-start md:items-center group">
              <div className="nodo-trayectoria absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-[#0B0C10] border border-[#6A3FA0] text-[#6A3FA0] group-hover:bg-[#6A3FA0] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-mono font-bold text-sm">
                05
              </div>

              <div className="w-full md:w-1/2 pl-14 md:pl-0 md:pr-14 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-xl relative overflow-hidden">
                  <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Militancia y Compromiso</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Política</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-2 mb-4">
                    <p>Involucrado desde joven acompañando a su familia en la Unión de Productores del Salado Norte (UPSAN) y en la militancia democrática.</p>
                    <p>Cofundador de la Escuela Raúl Alfonsín y dirigente militante en Franja Morada de la FCS-UNC.</p>
                  </div>

                  {/* Galería 05 con Lightbox */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {hito05Images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => openLightbox(hito05Images, idx, e)}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 group/img cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
                        aria-label={`Ampliar imagen ${idx + 1} de Trayectoria Política`}
                      >
                        <Image src={img.src} alt={img.alt} fill className="object-cover object-center group-hover/img:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
                        <div className="absolute inset-0 bg-[#6A3FA0]/0 group-hover/img:bg-[#6A3FA0]/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60 backdrop-blur-md px-3 py-2 rounded-full text-white text-xs">Ampliar</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 6: Laboral */}
            <div className="relative mb-6 flex flex-col md:flex-row-reverse items-start md:items-center group">
              <div className="nodo-trayectoria absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 bg-[#0B0C10] border border-[#6A3FA0] text-[#6A3FA0] group-hover:bg-[#6A3FA0] group-hover:text-white transition-colors duration-300 flex items-center justify-center font-mono font-bold text-sm">
                06
              </div>

              <div className="w-full md:w-1/2 pl-14 md:pl-14 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#6A3FA0]/40 transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[#6A3FA0] text-xs font-bold uppercase tracking-[0.2em]">Trabajo y Producción</span>
                    <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#6A3FA0]/30 bg-[#6A3FA0]/10 text-[#6A3FA0] font-mono">
                      Recurso gráfico pendiente
                    </span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Laboral</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-2">
                    <p>Tareas rurales familiares y producción apícola de miel en Santiago del Estero.</p>
                    <p>Asesor de organizaciones sociales y <strong className="text-white">asesor legislativo en el Concejo Deliberante de Córdoba</strong>.</p>
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>

          </div>

          <style jsx>{`
            .nodo-trayectoria {
              border-radius: 12px;
            }
            @media (max-width: 767px) {
              .timeline > .group {
                margin-bottom: 2rem;
              }
              .timeline .nodo-trayectoria {
                width: 2rem;
                height: 2rem;
                border-radius: 0.65rem;
                font-size: 0.7rem;
              }
              .timeline > .group > .w-full {
                padding-left: 3rem;
              }
              .timeline > .group > .w-full > div {
                padding: 1.1rem;
                border-radius: 1.25rem;
              }
              .timeline h4 {
                font-size: 1.15rem;
                line-height: 1.3;
              }
              .timeline > .group:last-child > .w-full > div > .flex {
                flex-wrap: wrap;
              }
            }
          `}</style>
        </section>

      </div>

      {/* --- LIGHTBOX MODAL --- */}
      {lightboxImages && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imágenes"
        >
          {/* Cerrar */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Cerrar ventana modal"
            className="absolute top-4 right-4 md:top-6 md:right-6 z-50 w-9 h-9 md:w-10 md:h-10 p-0 rounded-full bg-black/50 hover:bg-white/15 border border-white/20 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
          >
            <svg
              className="block w-[18px] h-[18px] shrink-0 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>

          {/* Imagen anterior */}
          {lightboxImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Imagen anterior"
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-50 w-9 h-9 md:w-10 md:h-10 p-0 rounded-full bg-black/50 hover:bg-white/15 border border-white/20 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
            >
              <svg
                className="block w-[18px] h-[18px] shrink-0 pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 6L8 12L14 18" />
              </svg>
            </button>
          )}

          {/* Imagen ampliada */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[75vh] max-h-[75vh] flex items-center justify-center">
              <Image
                src={lightboxImages[lightboxIndex].src}
                alt={lightboxImages[lightboxIndex].alt}
                fill
                className="object-contain rounded-2xl shadow-2xl"
                sizes="100vw"
                priority
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm font-medium text-white/90">{lightboxImages[lightboxIndex].alt}</p>
              {lightboxImages.length > 1 && (
                <p className="text-xs font-mono text-[#6A3FA0] mt-1">
                  {lightboxIndex + 1} / {lightboxImages.length}
                </p>
              )}
            </div>
          </div>

          {/* Imagen siguiente */}
          {lightboxImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Imagen siguiente"
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-50 w-9 h-9 md:w-10 md:h-10 p-0 rounded-full bg-black/50 hover:bg-white/15 border border-white/20 flex items-center justify-center text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6A3FA0]"
            >
              <svg
                className="block w-[18px] h-[18px] shrink-0 pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 6L16 12L10 18" />
              </svg>
            </button>
          )}
        </div>
      )}

      {/* FOOTER MODULARIZADO */}
      <Footer />
    </main>
  );
}
