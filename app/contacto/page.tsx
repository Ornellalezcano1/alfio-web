import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Button } from '../../components/ui/Button';

export default function Contacto() {
  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header />
      
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#5A189A]/10 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
      </div>

      <div className="relative z-10 block pt-40 pb-32 px-6 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Contact Text */}
          <div className="text-left pt-6 md:pt-10">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#8b5cf6]"></div>
              <span className="text-[#8b5cf6] font-bold tracking-widest text-xs uppercase">Conexión Institucional</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight leading-[1.05]">
              Hablemos de <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#6b47c2]">Futuro</span>
            </h1>
            <p className="text-lg md:text-xl text-[#e5e4e2]/70 mb-12 font-light max-w-lg leading-relaxed">
              Ya sea para debatir sobre políticas públicas, invitaciones académicas, conferencias o plantear un nuevo proyecto de gestión, mi buzón siempre está abierto.
            </p>
            
            <div className="space-y-8">
               <div className="flex items-center gap-6 text-[#e5e4e2]/80 group">
                 <div className="w-16 h-16 shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#8b5cf6]/20 group-hover:border-[#8b5cf6]/50 transition-all duration-300 shadow-lg">
                   <svg className="w-6 h-6 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold mb-1">Email Institucional</p>
                   <a href="mailto:contacto@alfioacosta.com" className="text-lg md:text-xl font-light hover:text-[#8b5cf6] transition-colors break-all">contacto@alfioacosta.com</a>
                 </div>
               </div>
               
               <div className="flex items-center gap-6 text-[#e5e4e2]/80 group">
                 <div className="w-16 h-16 shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#8b5cf6]/20 group-hover:border-[#8b5cf6]/50 transition-all duration-300 shadow-lg">
                   <svg className="w-6 h-6 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold mb-1">Ubicación Estratégica</p>
                   <p className="text-lg md:text-xl font-light">Córdoba Capital, Argentina</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-[#0A0A0E]/80 to-[#110524]/30 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_0_60px_rgba(139,92,246,0.15)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-[150%] h-[150%] -translate-y-1/4 translate-x-1/4 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8b5cf6]/30 to-transparent pointer-events-none transition-opacity duration-700"></div>
            
            <form className="relative z-10 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="nombre" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Nombre Completo</label>
                  <input type="text" id="nombre" className="bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all font-light" placeholder="Lic. Alfio Acosta" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Correo Electrónico</label>
                  <input type="email" id="email" className="bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all font-light" placeholder="correo@institucion.com" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                  <label htmlFor="asunto" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Motivo de Contacto</label>
                  <div className="relative">
                    <select id="asunto" className="w-full bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all appearance-none cursor-pointer font-light">
                      <option className="bg-[#0A0A0E] text-white">Invitación a Conferencia o Panel</option>
                      <option className="bg-[#0A0A0E] text-white">Propuesta Editorial / Entrevista</option>
                      <option className="bg-[#0A0A0E] text-white">Consultoría en Gestión Pública</option>
                      <option className="bg-[#0A0A0E] text-white">Otro Motivo</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-5 pointer-events-none text-white/50">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="mensaje" className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/60 font-bold ml-1">Mensaje</label>
                <textarea id="mensaje" rows={6} className="bg-[#050508]/80 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#8b5cf6]/80 focus:ring-1 focus:ring-[#8b5cf6]/50 transition-all resize-none font-light" placeholder="Escribe el detalle de tu solicitud aquí..."></textarea>
              </div>

              <Button type="button" variant="secondary" className="mt-4 w-full py-5">
                Enviar Mensaje
              </Button>
            </form>
          </div>
          
        </div>
      </div>

      <Footer />
    </main>
  );
}
