import { articulosData } from '../data';
import { notFound } from 'next/navigation';
import Header from '../../../components/ui/Header';
import Footer from '../../../components/ui/Footer';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import ScanViewer from '../../../components/ui/ScanViewer';
import HeaderBanner from '../../../components/ui/HeaderBanner';

function getMediaLogo(medio: string | undefined): string | null {
  if (!medio) return null;
  const normalized = medio.toLowerCase().trim();
  if (normalized.includes('voz')) {
    return '/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg';
  }
  if (normalized.includes('perfil')) {
    return '/Perfil_logo.svg';
  }
  if (normalized.includes('nación') || normalized.includes('nacion')) {
    return '/Logo_La_Nación.svg';
  }
  if (normalized.includes('clarín') || normalized.includes('clarin')) {
    return '/Clarín_logo.svg';
  }
  if (normalized.includes('infobae')) {
    return '/Infobae_logo.svg';
  }
  return null;
}

// This function can statically generate all the routes at build time
export function generateStaticParams() {
  return articulosData.map((articulo) => ({
    id: articulo.id,
  }));
}

function getArticleText(pdfFilename: string | undefined): string | null {
  if (!pdfFilename) return null;
  try {
    const jsonPath = path.join(process.cwd(), 'articles_data.json');
    if (!fs.existsSync(jsonPath)) return null;
    
    const fileContent = fs.readFileSync(jsonPath, 'utf-8');
    const articles = JSON.parse(fileContent);
    const article = articles.find((a: any) => a.filename === pdfFilename);
    return article ? article.text : null;
  } catch (error) {
    console.error('Error reading article text:', error);
    return null;
  }
}

// Global text cleaning function to strip title and author lines from extracted PDF text
function cleanArticleBodyText(rawText: string, title: string): string {
  if (!rawText) return "";
  
  let clean = rawText.trim();
  
  // 1. Identify and strip authors lines (e.g., "Por Alfio Germán Acosta \n 1 \n")
  const authorRegex = /Por\s+Alfio\s+Germ[aá]n\s+Acosta\s*(\n)?\s*1\s*(\n)?/i;
  const authorMatch = clean.match(authorRegex);
  
  if (authorMatch && authorMatch.index !== undefined) {
    const bodyStartIndex = authorMatch.index + authorMatch[0].length;
    return clean.slice(bodyStartIndex).trim();
  }
  
  // 2. Fallback prefix cleaning for titles without author footnotes (like Par 5.1)
  const normalizeForMatch = (str: string) => 
    str.toLowerCase().replace(/[\s\n\r\t]+/g, ' ').replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").trim();

  const normalizedTitle = normalizeForMatch(title);
  const normalizedText = normalizeForMatch(clean);
  
  if (normalizedText.startsWith(normalizedTitle)) {
    const lastWordOfTitle = title.split(/\s+/).pop() || "";
    const cleanedWord = lastWordOfTitle.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase();
    
    const words = clean.split(/\s+/);
    let index = -1;
    for (let i = 0; i < words.length; i++) {
      if (words[i].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase() === cleanedWord) {
        index = clean.toLowerCase().indexOf(words[i].toLowerCase()) + words[i].length;
        break;
      }
    }
    
    if (index !== -1) {
      return clean.slice(index).trim();
    }
  }
  
  return clean;
}

export default async function ArticuloPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const articulo = articulosData.find((a) => a.id === id);

  if (!articulo) {
    notFound();
  }

  const rawText = getArticleText(articulo.pdfFilename);
  
  // Clean rawText by removing titles/headers and excessive newlines
  const cleanText = rawText ? cleanArticleBodyText(rawText, articulo.titulo) : '';
  const cleanTextNoExcessNewlines = cleanText.replace(/\n\s*/g, ' ');
  const sentences = cleanTextNoExcessNewlines.split(/(?<=\.)\s+/);
  
  // Group sentences into paragraphs (e.g. 3 sentences per paragraph) for better readability
  const paragraphs = [];
  for (let i = 0; i < sentences.length; i += 3) {
    const chunk = sentences.slice(i, i + 3).join(' ');
    if (chunk.trim().length > 0) {
      paragraphs.push(chunk);
    }
  }

  return (
    <main className="min-h-screen font-sans bg-white text-[#1a1a1a] selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
      <Header theme="light" />

      <div className="relative z-10 pt-32 pb-24 px-6 max-w-4xl mx-auto">
        
        {/* Breadcrumb / Back button */}
        <div className="mb-12 flex justify-between items-center">
          <Link href="/articulos" className="inline-flex items-center text-[#4a4a4a] hover:text-[#8b5cf6] transition-colors text-sm font-medium uppercase tracking-widest">
            <span className="mr-2 text-lg leading-none">←</span> Volver a Artículos
          </Link>
          
          {/* Contador de visitas */}
          <div className="flex items-center gap-2 text-sm font-medium text-[#6b7280]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            <span>+1.200 lecturas</span>
          </div>
        </div>

        {/* 1. [BANNER DE ENCABEZADO] */}
        <HeaderBanner 
          bannerImages={articulo.bannerImages}
          titulo={articulo.titulo}
          categoria={articulo.categoria}
          fecha={articulo.fecha}
        />

        {/* 2. [APARTADO DE DIARIO ESCANEADO] */}
        {articulo.scanPdfFilename && (
          <ScanViewer 
            scanPdfFilename={articulo.scanPdfFilename} 
            scanImages={articulo.scanImages}
            medio={articulo.medio}
            fecha={articulo.fecha}
          />
        )}

        {/* 3. [CUERPO DEL ARTÍCULO] */}
        <div className="w-full">
          {/* Article Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-8 text-xs md:text-sm uppercase tracking-widest font-bold flex-wrap">
              <span className="text-[#8b5cf6] bg-[#8b5cf6]/10 px-4 py-1.5 rounded-full border border-[#8b5cf6]/20">
                {articulo.categoria}
              </span>
              <span className="text-[#4a4a4a]">{articulo.fecha}</span>
              <span className="text-[#cccccc]">•</span>
              <span className="text-[#4a4a4a]">{articulo.tiempo}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-[#0A0A0E] mb-8 leading-[1.15] tracking-tight">
              {articulo.titulo}
            </h1>
            
            {/* Media info (if applicable) */}
            {(articulo.categoria === 'Artículos periodísticos' || articulo.categoria === 'Entrevistas') && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl bg-[#f8f9fa] border border-[#e5e7eb] mb-8">
                <div className="flex-1">
                  <p className="text-sm text-[#6b7280] font-light mb-1">
                    {articulo.categoria === 'Artículos periodísticos' ? 'Publicado originalmente en:' : 'Referencia de Entrevista:'}
                  </p>
                  <div className="flex items-center gap-3">
                    {getMediaLogo(articulo.medio) ? (
                      <img 
                        src={getMediaLogo(articulo.medio)!} 
                        alt={`Logo de ${articulo.medio}`} 
                        className="h-5.5 max-w-[90px] object-contain opacity-70 hover:opacity-95 transition-opacity" 
                      />
                    ) : (
                      <span className="text-lg font-bold text-[#1a1a1a] uppercase tracking-wider">{articulo.medio || 'Archivo Histórico'}</span>
                    )}
                  </div>
                </div>
                {articulo.linkOriginal && (
                  <a 
                    href={articulo.linkOriginal} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30 hover:bg-[#8b5cf6] hover:text-white transition-all text-sm font-bold uppercase tracking-widest"
                  >
                    Ver Original ↗
                  </a>
                )}
              </div>
            )}
          </header>

          {/* Article Content */}
          <article className="prose prose-lg max-w-none mb-20 font-light text-[#333333] leading-relaxed marker:text-[#8b5cf6] prose-headings:text-[#0A0A0E] prose-a:text-[#8b5cf6]">
            {paragraphs.length > 0 ? (
              paragraphs.map((para, index) => (
                <p key={index} className="mb-6">{para}</p>
              ))
            ) : (
              <div className="p-10 text-center border border-[#e5e7eb] rounded-2xl bg-[#f9fafb]">
                <p className="text-xl text-[#6b7280]">El contenido de este artículo estará disponible a la brevedad.</p>
              </div>
            )}
          </article>

          {/* Embedded YouTube video for specific article */}
          {articulo.id === 'derecho-ciudad-grito-igualdad-libertad' && (
            <div className="mb-20 border-t border-[#e5e7eb] pt-12">
              <h3 className="text-lg font-bold text-[#0A0A0E] uppercase tracking-wider mb-6">
                Contenido Audiovisual Complementario
              </h3>
              <div className="w-full aspect-video rounded-3xl overflow-hidden border border-[#e5e7eb] shadow-md bg-black relative">
                <iframe
                  src="https://www.youtube.com/embed/XHMir-80I_Y"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Entrevista sobre el Derecho a la Ciudad"
                />
              </div>
            </div>
          )}

          {/* Footer actions (Citation and PDF Download) */}
          <div className="border-t border-[#e5e7eb] pt-12 flex flex-col md:flex-row gap-8 justify-between">
            <div className="flex-1 bg-[#f8f9fa] p-6 rounded-2xl border border-[#e5e7eb]">
              <h3 className="text-[#8b5cf6] font-bold text-xs uppercase tracking-widest mb-3">Sugerencia de Cita</h3>
              <p className="text-[#4b5563] text-sm font-mono leading-relaxed select-all">
                Acosta, A. G. ({articulo.fecha.split(' ').pop()}). <em>{articulo.titulo}</em>.{articulo.medio ? ` Publicado en ${articulo.medio}.` : ''} Alfio Acosta. https://alfioacosta.com/articulos/{articulo.id}
              </p>
            </div>

            <div className="shrink-0 flex items-center">
              {articulo.pdfFilename && (
                <a 
                  href={`/articulos-pdf/${encodeURIComponent(articulo.pdfFilename)}`}
                  download
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-[#8b5cf6] rounded-full hover:bg-[#7c3aed] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2 tracking-widest uppercase text-sm">
                    Descargar en PDF
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer theme="light" logoSrc="/Footer_Noticias.png" />
    </main>
  );
}
