import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Image from 'next/image';
import Link from 'next/link';

export default function SobreMi() {
  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />

      {/* --- LAYER 1: BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#5A189A]/10 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
        <div className="absolute bottom-[-25%] left-[-15%] w-[90%] md:w-[70%] h-[90%] md:h-[70%] bg-[#7A5C9A]/10 rounded-full blur-[200px] opacity-70" style={{ animation: 'mesh-2 45s ease-in-out infinite alternate-reverse' }}></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 block pt-40 pb-24 px-6 max-w-6xl mx-auto">
        
        {/* Intro Hero */}
        <section className="mb-32 flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <div className="mb-8 px-5 py-1.5 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/5 backdrop-blur-[12px] shadow-[0_0_15px_rgba(139,92,246,0.2)] inline-flex justify-center items-center">
              <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#e6e6fa]">El Intelectual Gestor</span>
            </div>
            <h1 className="font-heading text-3xl md:text-5xl font-bold mb-8 tracking-tight text-white leading-[1.05]">
              Identidad, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2] drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]">Teoría y Acción</span>
            </h1>
            <p className="text-lg md:text-xl text-[#e5e4e2]/80 font-light leading-relaxed mb-6 border-l-2 border-[#8b5cf6] pl-6">
              Soy Alfio Germán Acosta. Mi trabajo se desarrolla en la intersección entre la historia, la teoría política y sociológica, la investigación académica, la práctica política y la participación en el debate público.
            </p>
            <p className="text-base md:text-lg text-[#e5e4e2]/60 font-light leading-relaxed">
              Escribo sobre democracia, instituciones, liberalismo, republicanismo y cultura política en distintos medios del país; y desarrollo mi actividad académica en la Universidad Nacional de Córdoba.
            </p>
          </div>
          
          <div className="flex-1 w-full max-w-md">
             <div className="relative aspect-square w-full rounded-[3rem] bg-gradient-to-tl from-[#0A0A0E] via-[#110524] to-[#1a0b2e] border border-white/5 p-8 flex items-center justify-center shadow-[0_0_80px_rgba(139,92,246,0.15)] overflow-hidden group">
              <div className="absolute inset-0 rounded-full border border-[#8b5cf6]/10 animate-[spin_40s_linear_infinite] m-[-20%]" style={{ borderStyle: 'dashed' }}></div>
              <div className="absolute inset-4 rounded-full border border-[#5A189A]/20 animate-[spin_30s_linear_infinite_reverse] m-[-10%]"></div>
              
              <div className="relative z-10 text-center bg-[#050508]/80 backdrop-blur-md p-10 md:p-14 rounded-[2rem] border border-white/10 group-hover:border-[#8b5cf6]/50 transition-colors duration-500 shadow-2xl">
                <h2 className="font-heading text-3xl font-bold text-white mb-2 tracking-tight uppercase">Alfio Acosta</h2>
                <div className="w-10 h-1 bg-gradient-to-r from-[#8b5cf6] to-[#6a3fa0] mx-auto mb-4 rounded-full"></div>
                <p className="text-[#8b5cf6] uppercase tracking-[0.2em] text-[10px] font-bold">1985 — Presente</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Trayectorias - Línea del Tiempo Vertical */}
        <section className="mb-32">
          <div className="text-center mb-20">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-white mb-6">
              Mi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2] drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]">Trayectoria y Cronología</span>
            </h2>
            <p className="text-[#e5e4e2]/60 font-light text-lg max-w-2xl mx-auto">
              Un recorrido a través de mis orígenes, educación, formación de grado, investigación académica y compromiso cívico-laboral.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto px-4 before:absolute before:inset-y-0 before:left-4 md:before:left-1/2 before:w-[2px] before:bg-gradient-to-b before:from-[#8b5cf6] before:via-[#6a3fa0]/40 before:to-[#8b5cf6]/10 before:-translate-x-1/2">
            
            {/* Item 1: Orígenes */}
            <div className="relative mb-16 md:mb-24 flex flex-col md:flex-row items-start md:items-center group">
              {/* Connector Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#8b5cf6] border-4 border-[#0B0C10] shadow-[0_0_15px_rgba(139,92,246,0.8)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_20px_rgba(139,92,246,1)]"></div>
              
              {/* Content Panel (Left on Desktop) */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-16 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#8b5cf6]/40 hover:bg-[#110524]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                    <span className="font-heading text-6xl font-black text-[#8b5cf6]">01</span>
                  </div>
                  <span className="text-[#8b5cf6] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Santiago del Estero</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Orígenes y Trayectoria Social</h4>
                  <p className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base">
                    Nací el 18 de febrero en la localidad de La Bajada, departamento Alberdi, en el interior de Santiago del Estero, a 200 kilómetros de la capital provincial.
                  </p>
                </div>
              </div>
              {/* Spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 2: Educativa */}
            <div className="relative mb-16 md:mb-24 flex flex-col md:flex-row-reverse items-start md:items-center group">
              {/* Connector Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#8b5cf6] border-4 border-[#0B0C10] shadow-[0_0_15px_rgba(139,92,246,0.8)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_20px_rgba(139,92,246,1)]"></div>
              
              {/* Content Panel (Right on Desktop) */}
              <div className="w-full md:w-1/2 pl-12 md:pl-16 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#8b5cf6]/40 hover:bg-[#110524]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                    <span className="font-heading text-6xl font-black text-[#8b5cf6]">02</span>
                  </div>
                  <span className="text-[#8b5cf6] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Formación Inicial</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Educativa</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-3">
                    <p>Realicé mis estudios primarios en la Escuela Nº 874, en Estero, a seis kilómetros de La Bajada. La EGB3 la completé en el Colegio San Benito, de los Hermanos de La Salle en Santos Lugares.</p>
                    <p>Cursé los últimos años de la escuela media en la ciudad de Santiago del Estero, viviendo en el Oratorio Don Bosco de los Salesianos, y finalicé mis estudios secundarios en la Escuela de Comercio Antenor Ferreira.</p>
                  </div>
                </div>
              </div>
              {/* Spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 3: Universitaria */}
            <div className="relative mb-16 md:mb-24 flex flex-col md:flex-row items-start md:items-center group">
              {/* Connector Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#8b5cf6] border-4 border-[#0B0C10] shadow-[0_0_15px_rgba(139,92,246,0.8)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_20px_rgba(139,92,246,1)]"></div>
              
              {/* Content Panel (Left on Desktop) */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-16 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#8b5cf6]/40 hover:bg-[#110524]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                    <span className="font-heading text-6xl font-black text-[#8b5cf6]">03</span>
                  </div>
                  <span className="text-[#8b5cf6] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Córdoba — Grado</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Universitaria</h4>
                  <p className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base">
                    Desarrollé mi formación en Córdoba gracias a la Residencia Universitaria Salesiana (RUS). Inicié mis estudios en Abogacía y luego obtuve las licenciaturas en <strong className="text-white">Sociología</strong> (tesis calificada con 9) y en <strong className="text-white">Ciencia Política</strong> (tesis calificada con 10 y recomendación de publicación) en la Universidad Nacional de Córdoba.
                  </p>
                </div>
              </div>
              {/* Spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 4: Académica */}
            <div className="relative mb-16 md:mb-24 flex flex-col md:flex-row-reverse items-start md:items-center group">
              {/* Connector Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#8b5cf6] border-4 border-[#0B0C10] shadow-[0_0_15px_rgba(139,92,246,0.8)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_20px_rgba(139,92,246,1)]"></div>
              
              {/* Content Panel (Right on Desktop) */}
              <div className="w-full md:w-1/2 pl-12 md:pl-16 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#8b5cf6]/40 hover:bg-[#110524]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                    <span className="font-heading text-6xl font-black text-[#8b5cf6]">04</span>
                  </div>
                  <span className="text-[#8b5cf6] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Posgrado e Investigación</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Académica</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-3">
                    <p>Actualmente, soy <strong className="text-white">doctorando en Ciencia Política</strong> en el Centro de Estudios Avanzados (CEA) de la UNC.</p>
                    <p>Formo parte del programa de investigación en Teoría Política Moderna y Contemporánea. He publicado trabajos en la Revista Estudios del CEA, la revista Todo es Historia, y he recibido menciones especiales por trabajos de investigación.</p>
                  </div>
                </div>
              </div>
              {/* Spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 5: Política */}
            <div className="relative mb-16 md:mb-24 flex flex-col md:flex-row items-start md:items-center group">
              {/* Connector Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#8b5cf6] border-4 border-[#0B0C10] shadow-[0_0_15px_rgba(139,92,246,0.8)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_20px_rgba(139,92,246,1)]"></div>
              
              {/* Content Panel (Left on Desktop) */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-16 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#8b5cf6]/40 hover:bg-[#110524]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                    <span className="font-heading text-6xl font-black text-[#8b5cf6]">05</span>
                  </div>
                  <span className="text-[#8b5cf6] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Militancia y Compromiso</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Política</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-3">
                    <p>Comencé a involucrarme desde muy joven acompañando a mi familia en la Unión de Productores del Salado Norte (UPSAN) y en el Radicalismo. Fui delegado de curso en el Colegio San Benito.</p>
                    <p>Cuento con una trayectoria vinculada al radicalismo y a espacios de reflexión. Soy uno de los fundadores de la <strong className="text-white">Escuela Raúl Alfonsín</strong>, y formé parte de <strong className="text-white">Franja Morada</strong> en la Facultad de Ciencias Sociales de la UNC.</p>
                  </div>
                </div>
              </div>
              {/* Spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
            </div>

            {/* Item 6: Laboral */}
            <div className="relative mb-8 flex flex-col md:flex-row-reverse items-start md:items-center group">
              {/* Connector Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#8b5cf6] border-4 border-[#0B0C10] shadow-[0_0_15px_rgba(139,92,246,0.8)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:shadow-[0_0_20px_rgba(139,92,246,1)]"></div>
              
              {/* Content Panel (Right on Desktop) */}
              <div className="w-full md:w-1/2 pl-12 md:pl-16 text-left">
                <div className="bg-[#0A0A0E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#8b5cf6]/40 hover:bg-[#110524]/60 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)] transition-all duration-500 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 transition-all duration-500 group-hover:scale-110 group-hover:opacity-20">
                    <span className="font-heading text-6xl font-black text-[#8b5cf6]">06</span>
                  </div>
                  <span className="text-[#8b5cf6] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Trabajo y Producción</span>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3">Trayectoria Laboral</h4>
                  <div className="text-[#e5e4e2]/70 font-light leading-relaxed text-sm md:text-base space-y-3">
                    <p>Desde muy joven trabajé junto con mi familia en tareas rurales y en la producción y comercialización de sus productos. Actualmente, soy productor de miel.</p>
                    <p>Además, me desempeño como asesor de organizaciones sociales de Santiago del Estero y como <strong className="text-white">asesor legislativo en el Concejo Deliberante de Córdoba</strong>.</p>
                  </div>
                </div>
              </div>
              {/* Spacer for desktop */}
              <div className="hidden md:block w-1/2"></div>
            </div>
          </div>
        </section>

      </div>

      {/* FOOTER MODULARIZADO */}
      <Footer />
    </main>
  );
}
