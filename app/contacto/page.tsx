import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import ContactForm from '../../components/ui/ContactForm';

export default function Contacto() {
  return (
    <main className="min-h-screen font-sans bg-[#0B0C10] text-[#e5e4e2] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">
      <Header />
      
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0A0A12] via-[#050508] to-[#020204]">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] md:w-[60%] h-[80%] md:h-[60%] bg-[#6A3FA0]/10 rounded-full blur-[180px] opacity-80" style={{ animation: 'mesh-1 40s ease-in-out infinite alternate' }}></div>
      </div>

      <div className="relative z-10 block pt-40 pb-12 md:pb-32 px-4 sm:px-6 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Contact Text */}
          <div className="text-left pt-6 md:pt-10">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#6A3FA0]"></div>
              <span className="text-[#6A3FA0] font-bold tracking-widest text-xs uppercase">Conexión Institucional</span>
            </div>
            <h1 className="font-heading text-3xl md:text-7xl font-bold mb-6 text-white tracking-tight leading-[1.05]">
              Hablemos de <br/>
              <span className="text-[#9C86C8]">Futuro</span>
            </h1>
            <p className="text-lg md:text-xl text-[#e5e4e2]/70 mb-12 font-light max-w-lg leading-relaxed">
              Ya sea para debatir sobre políticas públicas, invitaciones académicas, conferencias o plantear un nuevo proyecto de gestión, mi buzón siempre está abierto.
            </p>
            
            <div className="space-y-8">
               <div className="flex items-center gap-3 md:gap-6 text-[#e5e4e2]/80 group">
                 <div className="w-11 h-11 md:w-16 md:h-16 shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#6A3FA0]/20 group-hover:border-[#6A3FA0]/50 transition-all duration-300 shadow-lg">
                   <svg className="w-5 h-5 md:w-6 md:h-6 text-[#6A3FA0]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold mb-1">Email Oficial</p>
                   <a href="mailto:alfiogacosta@gmail.com" className="text-base md:text-xl font-light hover:text-[#6A3FA0] transition-colors break-all">alfiogacosta@gmail.com</a>
                 </div>
               </div>
               
               <div className="flex items-center gap-3 md:gap-6 text-[#e5e4e2]/80 group">
                 <div className="w-11 h-11 md:w-16 md:h-16 shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#6A3FA0]/20 group-hover:border-[#6A3FA0]/50 transition-all duration-300 shadow-lg">
                   <svg className="w-5 h-5 md:w-6 md:h-6 text-[#6A3FA0]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-[#e5e4e2]/50 font-bold mb-1">Ubicación Estratégica</p>
                   <p className="text-lg md:text-xl font-light">Córdoba Capital, Argentina</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-[#0A0A0E]/80 to-[#110524]/30 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_0_60px_rgba(106,63,160,0.15)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-[150%] h-[150%] -translate-y-1/4 translate-x-1/4 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#6A3FA0]/30 to-transparent pointer-events-none transition-opacity duration-700"></div>
            
            <ContactForm />
          </div>
          
        </div>
      </div>

      <Footer />
    </main>
  );
}
