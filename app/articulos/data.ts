export type CategoriaArticulo = 'Artículos periodísticos' | 'Entrevistas' | 'Participación en medios';

export interface Articulo {
  id: string;
  titulo: string;
  fecha: string;
  categoria: CategoriaArticulo;
  tiempo: string;
  extracto: string;
  medio?: string;
  linkOriginal?: string;
  notaAdicional?: string;
  pdfFilename?: string;
  scanPdfFilename?: string;
  scanImages?: string[];
  bannerImage?: string;
  bannerImages?: string[];
}

export const articulosData: Articulo[] = [
  {
    id: 'la-juventud-radical-franja-morada',
    titulo: 'La Juventud Radical y la Franja Morada antes del 24 de marzo',
    fecha: '24 Marzo, 2024',
    categoria: 'Artículos periodísticos',
    tiempo: '8 min de lectura',
    extracto: 'Una revisión histórica sobre el posicionamiento de la Juventud Radical y Franja Morada frente al golpe de estado de 1976 y su rechazo a la violencia armada.',
    medio: 'Perfil Córdoba',
    notaAdicional: 'La versión publicada en el diario fue una versión reducida del texto original. Aquí se presenta la versión completa y original del autor.',
    pdfFilename: '7.1- La Juventud Radical y la Franja Morada antes del 24 de marzo.pdf',
    scanPdfFilename: '7.2- AGA_Perfil_L Juventud Radical- 23-03-2025.pdf',
    scanImages: ['/articulos-pdf/7.2- AGA_Perfil_L Juventud Radical- 23-03-2025.pdf'],
    bannerImages: [
      '/imagenes-articulos/Juventud_Radical_1.JPG',
      '/imagenes-articulos/Juventud_Radical_2.jpg',
      '/imagenes-articulos/Juventud_Radical_3.jpg'
    ]
  },
  {
    id: 'alfonsin-y-los-intelectuales-parque-norte',
    titulo: 'Alfonsín y los intelectuales: la dimensión liberal igualitaria de Parque Norte',
    fecha: '1 Diciembre, 2023',
    categoria: 'Artículos periodísticos',
    tiempo: '10 min de lectura',
    extracto: 'Análisis de la influencia del campo intelectual en el liderazgo político de Alfonsín y en la construcción del discurso "Convocatoria para una convergencia democrática".',
    medio: 'La Nación',
    pdfFilename: '9.1- Alfonsín y los intelectuales_la dimensión liberal igualitaria de Parque Norte_Para LA NACION.pdf',
    scanPdfFilename: '9.2- AGA_La Nacion_Alfonsin y los intelectuales- 28-02-2026.pdf',
    scanImages: ['/articulos-pdf/9.2- AGA_La Nacion_Alfonsin y los intelectuales- 28-02-2026.pdf'],
    bannerImages: [
      '/imagenes-articulos/Alfonsin_Intelectuales_1.jpg',
      '/imagenes-articulos/Alfonsin_Intelectuales_2.jpg',
      '/imagenes-articulos/Alfonsin_Intelectuales_3.jpg'
    ]
  },
  {
    id: 'alfonsin-ilustrado-democracia',
    titulo: 'Alfonsín, el ilustrado de la democracia argentina',
    fecha: '10 Diciembre, 2023',
    categoria: 'Artículos periodísticos',
    tiempo: '6 min de lectura',
    extracto: 'Una reflexión a partir de la concepción kantiana de la ilustración para comprender el papel fundamental de Raúl Alfonsín en el retorno a la democracia y el fomento de la autonomía ciudadana.',
    medio: 'La Nación',
    pdfFilename: '10.1- Alfonsín, el ilustrado de la democracia argentina-Definitivo- LANACION.pdf',
    scanPdfFilename: '10.2- La Nacion_23-03-2026.pdf',
    scanImages: ['/articulos-pdf/10.2- La Nacion_23-03-2026.pdf'],
    bannerImages: [
      '/imagenes-articulos/Alfonsin_Ilustrado_1.jpg',
      '/imagenes-articulos/Alfonsin_Ilustrado_2.jpg',
      '/imagenes-articulos/Alfonsin_Ilustrado_3.jpg'
    ]
  },
  {
    id: 'fantasma-argentino-peru',
    titulo: 'El nuevo fantasma argentino ya no es Venezuela, es Perú',
    fecha: '2023',
    categoria: 'Artículos periodísticos',
    tiempo: '5 min de lectura',
    extracto: 'La crisis de representación y fragmentación política peruana como una advertencia real para la Argentina frente al desgaste y apatía institucional.',
    medio: 'La Voz',
    pdfFilename: '11.1- El nuevo fantasma argentino ya no es Venezuela, es Perú-Definitivo_LA VOZ OK.pdf',
    scanPdfFilename: '11.2- La Voz_09-04-2026.pdf',
    scanImages: ['/articulos-pdf/11.2- La Voz_09-04-2026.pdf'],
    bannerImages: [
      '/imagenes-articulos/Fantasma_Argentino.webp'
    ]
  },
  {
    id: 'muerte-dios-muerte-razon',
    titulo: 'De la muerte de Dios a la muerte de la razón',
    fecha: '2024',
    categoria: 'Artículos periodísticos',
    tiempo: '7 min de lectura',
    extracto: 'Un análisis de los desplazamientos simbólicos en la modernidad occidental y cómo la razón cede lugar a las emociones y afectos desbordados en la política actual.',
    medio: 'Clarín',
    pdfFilename: 'De la muerte de Dios a la muerte de la razón-CLARIN.pdf',
    bannerImages: [
      '/imagenes-articulos/Muerte_Dios.webp'
    ]
  },
  {
    id: 'recordamos-alfonsin-lo-necesitamos',
    titulo: 'Recordamos a Alfonsín no porque él lo necesite, sino porque nosotros lo necesitamos',
    fecha: '2024',
    categoria: 'Artículos periodísticos',
    tiempo: '6 min de lectura',
    extracto: 'Una reivindicación de la vigencia del pensamiento alfonsinista ante una época marcada por antagonismos y la necesidad urgente de consensos y diálogo.',
    medio: 'La Nación',
    pdfFilename: 'Recordamos a Alfonsín no porque él lo necesite, sino porque nosotros lo necesitamos. Para INFOBAE.pdf',
    bannerImages: [
      '/imagenes-articulos/Recordamos_Alfonsin_1.jpg',
      '/imagenes-articulos/Recordamos_Alfonsin_2.jpg',
      '/imagenes-articulos/Recordamos_Alfonsin_3.jpg'
    ]
  },
  {
    id: 'dia-derechos-humanos-sintesis-alfonsinista',
    titulo: 'Día de los Derechos Humanos. Libertad e igualdad, la síntesis alfonsinista',
    fecha: '10 Diciembre, 2024',
    categoria: 'Artículos periodísticos',
    tiempo: '12 min de lectura',
    extracto: 'El compromiso histórico del radicalismo con los Derechos Humanos y el equilibrio ético y jurídico alcanzado durante la presidencia de Raúl Alfonsín.',
    medio: 'La Voz',
    pdfFilename: '5.1- Día de los Derechos Humanos. Libertad e igualdad, la síntesis alfonsinista.pdf',
    scanPdfFilename: '5.2- La Voz_08-12-2024.pdf',
    scanImages: ['/articulos-pdf/5.2- La Voz_08-12-2024.pdf'],
    bannerImages: ['/imagenes-articulos/Derechos_Humanos.jpg']
  },
  {
    id: 'beatriz-sarlo-club-cultura-socialista',
    titulo: 'Beatriz Sarlo y el Club de la Cultura Socialista',
    fecha: '2024',
    categoria: 'Artículos periodísticos',
    tiempo: '8 min de lectura',
    extracto: 'Un recorrido por la influencia intelectual de Beatriz Sarlo y el impacto del Club de la Cultura Socialista en el pensamiento de centroizquierda en Argentina.',
    medio: 'La Voz',
    pdfFilename: '6.1- Beatriz Sarlo y el club de la cultura Socialista.pdf',
    scanPdfFilename: '6.2- AGA_La Voz_ Beatriz Sarlo y el club de la cultura socialista- 23-12-2024.pdf',
    scanImages: ['/articulos-pdf/6.2- AGA_La Voz_ Beatriz Sarlo y el club de la cultura socialista- 23-12-2024.pdf'],
    bannerImages: ['/imagenes-articulos/Beatriz_Sarlo.webp']
  },
  {
    id: 'derecho-ciudad-grito-igualdad-libertad',
    titulo: 'El derecho a la ciudad es un grito por la igualdad y la libertad',
    fecha: '2024',
    categoria: 'Artículos periodísticos',
    tiempo: '10 min de lectura',
    extracto: 'Una mirada crítica sobre las problemáticas urbanas en Córdoba bajo el lente de los conceptos del derecho a la ciudad y la justicia espacial.',
    medio: 'La Voz',
    pdfFilename: '8.1- El derecho a la ciudad es un grito por la igualdad y la libertad- Version completa.pdf',
    scanPdfFilename: '8.2- AGA_La Voz_Derecho a la Ciudad- 10-09-2025.pdf',
    scanImages: ['/articulos-pdf/8.2- AGA_La Voz_Derecho a la Ciudad- 10-09-2025.pdf'],
    bannerImages: ['/imagenes-articulos/Derecho_Igualdad.jfif']
  },
  {
    id: 'keiko-fujimori-clarin',
    titulo: 'Keiko Fujimori: de las derrotas a una victoria ajustada en un país difícil de gobernar',
    fecha: '30 Junio, 2026',
    categoria: 'Artículos periodísticos',
    tiempo: '5 min de lectura',
    extracto: 'Análisis de la trayectoria de Keiko Fujimori, su ajustada victoria presidencial en Perú tras tres derrotas previas, y los complejos desafíos de gobernabilidad en un contexto de inestabilidad y fragmentación.',
    medio: 'Clarín',
    linkOriginal: 'https://www.clarin.com/opinion/keiko-fujimori-derrotas-victoria-ajustada-pais-gobernar_0_qJrEJVxoMh.html',
    pdfFilename: 'keiko-fujimori-clarin.pdf'
  },
  {
    id: 'el-pendulo-colombiano-perfil',
    titulo: 'El péndulo colombiano y el tigre que no sorprende',
    fecha: '13 Junio, 2026',
    categoria: 'Artículos periodísticos',
    tiempo: '6 min de lectura',
    extracto: 'Análisis del panorama electoral en Colombia tras la primera vuelta de las elecciones presidenciales de 2026, el ascenso de liderazgos outsiders y la reconfiguración de la campaña digital.',
    medio: 'Perfil',
    linkOriginal: 'https://www.perfil.com/noticias/cordoba/el-pendulo-colombiano-y-el-tigre-que-no-sorprende.phtml',
    pdfFilename: 'el-pendulo-colombiano-perfil.pdf'
  }
];
