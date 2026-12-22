import { articulosData } from '../data';
import { notFound } from 'next/navigation';
import Header from '../../../components/ui/Header';
import Footer from '../../../components/ui/Footer';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import ScanViewer from '../../../components/ui/ScanViewer';
import HeaderBanner from '../../../components/ui/HeaderBanner';
import { Button } from '../../../components/ui/Button';
import { ArrowIcon } from '../../../components/ui/ArrowIcon';

function getMediaLogoConfig(medio: string | undefined): { src: string; className: string } | null {
  if (!medio) return null;
  const normalized = medio.toLowerCase().trim();

  if (normalized.includes('voz')) {
    return {
      src: '/Logo_of_La_Voz_del_interior_newspaper_since_2009.svg',
      className: 'h-4 max-w-[90px] object-contain opacity-80 hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('perfil')) {
    return {
      src: '/Perfil_logo.svg',
      className: 'h-5 max-w-[100px] object-contain opacity-80 hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('nación') || normalized.includes('nacion')) {
    return {
      src: '/Logo_La_Nacion.svg',
      className: 'h-5 max-w-[110px] object-contain opacity-80 hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('clarín') || normalized.includes('clarin')) {
    return {
      src: '/Clarin_logo.svg',
      className: 'h-5 max-w-[100px] object-contain opacity-80 hover:opacity-100 transition-opacity',
    };
  }
  if (normalized.includes('infobae')) {
    return {
      src: '/Infobae_logo.svg',
      className: 'h-5 max-w-[100px] object-contain opacity-80 hover:opacity-100 transition-opacity',
    };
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
    const article = articles.find((a: { filename: string; text: string }) => a.filename === pdfFilename);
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

  // 1. Identify and strip author line footnote
  const authorRegex = /Por\s+Alfio\s+Germ[aá]n\s+Acosta\s*(\n)?\s*\d*\s*(\n)?/i;
  clean = clean.replace(authorRegex, '');

  // 2. Strip title if it repeats at the beginning
  const normalize = (str: string) => str.toLowerCase().replace(/[^\w]/g, '');
  if (title && normalize(clean).startsWith(normalize(title).slice(0, 20))) {
    const titleWords = title.split(/\s+/);
    const lastWord = titleWords[titleWords.length - 1].replace(/[^\w]/g, '').toLowerCase();
    const cleanWords = clean.split(/\s+/);
    let matchIdx = -1;
    for (let i = 0; i < Math.min(cleanWords.length, 30); i++) {
      if (cleanWords[i].replace(/[^\w]/g, '').toLowerCase() === lastWord) {
        matchIdx = clean.indexOf(cleanWords[i]) + cleanWords[i].length;
        break;
      }
    }
    if (matchIdx !== -1) {
      clean = clean.slice(matchIdx).trim();
    }
  }

  return clean.trim();
}

export default async function ArticuloPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const articulo = articulosData.find((a) => a.id === id);

  if (!articulo) {
    notFound();
  }

  const rawText = getArticleText(articulo.contentFilename || articulo.pdfFilename || articulo.id);
  const cleanText = rawText ? cleanArticleBodyText(rawText, articulo.titulo) : '';

  // Reconstruction pipeline for PDF text to eliminate single-word per line bug
  const reconstructParagraphs = (text: string): string[] => {
    if (!text) return [];

    const cleaned = text
      .replace(/\r\n/g, '\n')
      .replace(/\n\s*\d+\s*(?=\n)/g, '\n'); // Strip standalone PDF page numbers

    const lines = cleaned.split('\n');
    const blocks: string[] = [];
    let currentBlock: string[] = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || /^\d+$/.test(trimmed)) continue;

      const isHeading = /^¿[^\.\?]+\?$/i.test(trimmed) ||
        (trimmed.startsWith('¿') && trimmed.includes('?') && trimmed.length < 120) ||
        /^(bibliograf[íi]a|referencias(?:\s+(?:bibliogr[áa]ficas|hemerogr[áa]ficas))?)$/i.test(trimmed) ||
        /^(introducci[oó]n|conclusi[oó]n|palabras\s+clave)$/i.test(trimmed);

      if (isHeading) {
        if (currentBlock.length > 0) {
          blocks.push(currentBlock.join(' '));
          currentBlock = [];
        }
        blocks.push(`## ${trimmed}`);
      } else {
        currentBlock.push(trimmed);
      }

      // Paragraph boundary: punctuation at end of line and sufficient word length
      if (/[\.\:\?\!]\s*$/.test(trimmed) && currentBlock.join(' ').length > 220) {
        blocks.push(currentBlock.join(' '));
        currentBlock = [];
      }
    }

    if (currentBlock.length > 0) {
      blocks.push(currentBlock.join(' '));
    }

    return blocks.map(b => b.replace(/\s+/g, ' ').trim()).filter(b => b.length > 0);
  };

  const reconstructedBlocks = (
    articulo.id === 'el-precariado' ||
    articulo.id === 'lula-el-hijo-del-brasil'
  )
    ? cleanText.split(/\n\s*\n/).map(block => block.trim()).filter(Boolean)
    : reconstructParagraphs(cleanText);
  const blocksWithReferenceHeadings = reconstructedBlocks.flatMap((block) => {
    const match = block.match(/^(Referencias(?:\s+(?:bibliográficas|hemerográficas))?|Bibliografía)\s+(?=[A-ZÁÉÍÓÚÑ])/i);
    return match
      ? [`## ${match[1]}`, block.slice(match[0].length).trim()]
      : [block];
  });
  const paragraphBlocks = articulo.id === 'derecho-ciudad-grito-igualdad-libertad'
    ? blocksWithReferenceHeadings.flatMap((block) =>
        block.split(/(?=●\s*)/).map((part) => part.trim()).filter(Boolean)
      )
    : blocksWithReferenceHeadings;

  // Render reconstructed blocks to semantic JSX
  const articleBlocks = paragraphBlocks.map((block, idx) => {
    const contentBlock = block.replace(/^##\s*/, '').trim();
    const isQuestionHeading = /^¿[^\.\?]+\?$/i.test(contentBlock) || (contentBlock.startsWith('¿') && contentBlock.includes('?') && contentBlock.length < 120);
    const isBiblioHeading = /^(bibliograf[íi]a|referencias(?:\s+(?:bibliogr[áa]ficas|hemerogr[áa]ficas))?)$/i.test(contentBlock);
    const isSubheading = /^(el nacimiento de|la fundación de|tres días después|en segundo lugar|en primer lugar)/i.test(contentBlock) && contentBlock.length < 90;

    if (isBiblioHeading) {
      return (
        <h2 key={idx} className="text-2xl font-bold font-heading text-[#0A0A0E] mt-12 mb-6 pt-6 border-t border-gray-200">
          <strong className="font-bold text-[#0A0A0E]">{contentBlock}</strong>
        </h2>
      );
    }

    if (isQuestionHeading || isSubheading || (articulo.id === 'el-precariado' && contentBlock === 'Carencia y pérdida')) {
      return (
        <h2 key={idx} className="text-2xl md:text-3xl font-heading font-bold text-[#0A0A0E] mt-10 mb-5 leading-snug">
          {contentBlock}
        </h2>
      );
    }

    if (contentBlock.startsWith('“') || contentBlock.startsWith('"') || (contentBlock.includes('“') && contentBlock.length < 250)) {
      return (
        <blockquote key={idx} className="my-8 pl-6 border-l-4 border-[#6A3FA0] italic text-[#2d3748] bg-[#f8f9fa] py-4 pr-4 rounded-r-2xl text-base md:text-lg font-light leading-relaxed">
          {contentBlock}
        </blockquote>
      );
    }

    if (/^(\d+[\.\)]|\-|\•|●)\s+/.test(contentBlock)) {
      const item = contentBlock.match(/^(\d+[\.\)]|\-|\•|●)\s+(.+)$/);
      return (
        <div key={idx} className="my-4 grid grid-cols-[2rem_minmax(0,1fr)] gap-3 p-4 bg-[#f8f9fa] rounded-2xl border border-gray-100 text-[#2d3748] leading-relaxed">
          <span className="text-right font-semibold tabular-nums">{item?.[1]}</span>
          <p className="min-w-0 text-base">{item?.[2] ?? contentBlock}</p>
        </div>
      );
    }

    if (/^[A-Z][a-z]+,\s+[A-Z]\.\s+\(\d{4}\)/.test(contentBlock)) {
      return (
        <p key={idx} className="mb-4 pl-6 -indent-6 text-sm text-[#4b5563] font-mono leading-relaxed">
          {contentBlock}
        </p>
      );
    }

    return (
      <p key={idx} className="mb-6 text-base md:text-lg text-[#333333] font-light leading-[1.8] max-w-[68ch]">
        {contentBlock}
      </p>
    );
  });

  return (
    <main className="min-h-screen font-sans bg-white text-[#1a1a1a] selection:bg-[#6A3FA0] selection:text-white overflow-x-hidden">
      <Header theme="light" />

      <div className="relative z-10 pt-32 pb-24 px-4 sm:px-6 max-w-4xl mx-auto">

        {/* Breadcrumb / Back button */}
        <div className="mb-12 flex justify-between items-center">
          <Link href="/articulos" className="inline-flex items-center text-[#4a4a4a] hover:text-[#6A3FA0] transition-colors text-sm font-medium uppercase tracking-widest">
            <ArrowIcon direction="left" className="mr-2 h-5 w-5" /> Volver a Artículos
          </Link>

          {/* Lecturas */}
          <div className="flex items-center gap-2 text-sm font-medium text-[#6b7280]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            <span>Lectura institucional</span>
          </div>
        </div>

        {/* 1. [BANNER DE ENCABEZADO] */}
        {!(articulo.id === 'lula-el-hijo-del-brasil' && !articulo.bannerImages?.length) && (
          <HeaderBanner
            bannerImages={articulo.bannerImages}
            titulo={articulo.titulo}
            categoria={articulo.categoria}
            fecha={articulo.fecha}
            objectPosition={articulo.objectPosition}
            imageFit={articulo.imageFit}
          />
        )}

        {/* 2. [APARTADO DE DIARIO ESCANEADO] */}
        {articulo.scanPdfFilename && (
          <ScanViewer
            scanPdfFilename={articulo.scanPdfFilename}
            scanImages={articulo.scanImages}
            medio={articulo.medio}
            fecha={articulo.fecha}
          />
        )}

        <article className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-[#e5e7eb] mt-12">
          <header className="border-b border-[#f3f4f6] pb-10 mb-12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <span className="px-4 py-1.5 rounded-full border border-[#6A3FA0]/20 bg-[#6A3FA0]/5 text-[#6A3FA0] text-xs font-bold uppercase tracking-widest">
                {articulo.categoria}
              </span>
              <div className="flex items-center gap-4 text-xs text-[#6b7280]">
                {articulo.medio && <span className="font-semibold">{articulo.medio}</span>}
                {articulo.fecha && <span>• {articulo.fecha}</span>}
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-[#0A0A0E] mb-8 leading-[1.15] tracking-tight text-left">
              {articulo.titulo}
            </h1>

            {/* Media info (if applicable) */}
            {(articulo.categoria === 'Columnas de Opinión' || articulo.categoria === 'Análisis Político') && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl bg-[#f8f9fa] border border-[#e5e7eb] mb-8">
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-widest text-[#6b7280] font-bold mb-2">
                    Publicado en:
                  </p>
                  <div className="flex items-center gap-3">
                    {(() => {
                      const logoCfg = getMediaLogoConfig(articulo.medio);
                      if (logoCfg) {
                        return (
                          <img
                            src={logoCfg.src}
                            alt={`Logo de ${articulo.medio}`}
                            className={logoCfg.className}
                          />
                        );
                      }
                      return (
                        <span className="text-base font-bold text-[#1a1a1a] uppercase tracking-wider">{articulo.medio || 'Publicación Periodística'}</span>
                      );
                    })()}
                  </div>
                </div>
                {articulo.linkOriginal && (
                  <Button
                    href={articulo.linkOriginal}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                  >
                    Ir a la fuente <ArrowIcon direction="up-right" />
                  </Button>
                )}
              </div>
            )}
          </header>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-16 font-light text-[#333333] leading-relaxed marker:text-[#6A3FA0] prose-headings:text-[#0A0A0E] prose-a:text-[#6A3FA0] text-left">
            {articleBlocks.length > 0 ? (
              articleBlocks
            ) : (
              <div className="p-10 text-center border border-[#e5e7eb] rounded-2xl bg-[#f9fafb]">
                <p className="text-xl text-[#6b7280]">El contenido de este artículo puede consultarse mediante la fuente original o descarga de PDF.</p>
                {articulo.linkOriginal && (
                  <Button href={articulo.linkOriginal} target="_blank" rel="noopener noreferrer" variant="primary" size="sm" className="mt-4">
                    Ver nota original <ArrowIcon direction="up-right" />
                  </Button>
                )}
              </div>
            )}
          </div>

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
          <div className="border-t border-[#e5e7eb] pt-12 flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            <div className="flex-1 bg-[#f8f9fa] p-6 rounded-2xl border border-[#e5e7eb]">
              <h3 className="text-[#6A3FA0] font-bold text-xs uppercase tracking-widest mb-3">Sugerencia de Cita</h3>
              <p className="text-[#4b5563] text-sm font-mono leading-relaxed select-all">
                Acosta, A. G. ({articulo.fecha.split(' ').pop()}). <em>{articulo.titulo}</em>.{articulo.medio ? ` Publicado en ${articulo.medio}.` : ''} Alfio Acosta. https://alfioacosta.com/articulos/{articulo.id}
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap items-center gap-3">
              {articulo.linkOriginal && (
                <Button
                  href={articulo.linkOriginal}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="md"
                >
                  Fuente original <ArrowIcon direction="up-right" />
                </Button>
              )}
              {articulo.pdfFilename && (
                <Button
                  href={`/articulos-pdf/${encodeURIComponent(articulo.pdfFilename)}`}
                  download
                  variant="primary"
                  size="md"
                >
                  Descargar en PDF <ArrowIcon direction="down" />
                </Button>
              )}
            </div>
          </div>
        </article>
      </div>

      <Footer theme="light" />
    </main>
  );
}
