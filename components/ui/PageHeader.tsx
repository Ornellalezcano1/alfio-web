interface PageHeaderProps {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
}

export default function PageHeader({ badge, titleMain, titleHighlight, description }: PageHeaderProps) {
  return (
    <section className="relative mb-20 text-center max-w-4xl mx-auto pt-6 overflow-visible">
      {/* Background Abstract Vectors (Circles, lines, subtle nodes) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-80 md:opacity-55">
        <div className="relative shrink-0 w-[22rem] h-[22rem] md:w-[48rem] md:h-[48rem]">
          <div className="absolute inset-0 rounded-full border border-[#9C86C8]/25 animate-[spin_45s_linear_infinite]" style={{ borderStyle: 'dashed' }} />
          <div className="absolute inset-12 rounded-full border border-[#9C86C8]/20 animate-[spin_35s_linear_infinite_reverse]" />
          <svg className="absolute inset-0 w-full h-full opacity-55 pointer-events-none" viewBox="0 0 800 800">
            <circle cx="400" cy="400" r="180" stroke="#9C86C8" strokeWidth="1" strokeDasharray="4 6" fill="none" className="animate-[spin_60s_linear_infinite] origin-center" />
            <line x1="200" y1="400" x2="600" y2="400" stroke="#9C86C8" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
            <line x1="400" y1="200" x2="400" y2="600" stroke="#9C86C8" strokeWidth="1" strokeDasharray="2 4" opacity="0.45" />
            <circle cx="220" cy="400" r="3.5" fill="#9C86C8" className="animate-pulse" />
            <circle cx="580" cy="400" r="3" fill="#ffffff" className="animate-pulse" />
            <circle cx="400" cy="220" r="4" fill="#9C86C8" className="animate-pulse" />
            <circle cx="400" cy="580" r="3.5" fill="#9C86C8" className="animate-pulse" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="mb-6 px-5 py-1.5 rounded-full border border-[#6A3FA0]/40 bg-[#6A3FA0]/10 backdrop-blur-[12px] shadow-[0_0_20px_rgba(106,63,160,0.25)] inline-flex justify-center items-center">
          <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-medium text-[#F2F4F7]">
            {badge}
          </span>
        </div>

        <h1 className="font-heading text-3xl md:text-6xl font-bold mb-6 tracking-tight text-white leading-[1.08]">
          {titleMain}{' '}
          <span className="text-[#9C86C8] drop-shadow-[0_0_15px_rgba(156,134,200,0.35)]">
            {titleHighlight}
          </span>
        </h1>

        <p className="text-base md:text-xl text-[#e5e4e2]/75 font-light leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}
