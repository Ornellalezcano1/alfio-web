export type CategoriaArticulo = 'Análisis Político' | 'Ensayos e Historia' | 'Columnas de Opinión';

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
  contentFilename?: string;
  scanPdfFilename?: string;
  scanImages?: string[];
  bannerImage?: string;
  bannerImages?: string[];
  objectPosition?: string;
  imageFit?: 'cover' | 'contain';
}

export const articulosData: Articulo[] = [
  {
    id: 'la-juventud-radical-franja-morada',
    titulo: 'La Juventud Radical y la Franja Morada antes del 24 de marzo',
    fecha: '22 Marzo, 2025',
    categoria: 'Ensayos e Historia',
    tiempo: '8 min de lectura',
    extracto: 'Una revisión histórica sobre el posicionamiento de la Juventud Radical y Franja Morada frente al golpe de estado de 1976 y su rechazo a la violencia armada.',
    medio: 'Perfil Córdoba',
    linkOriginal: 'https://perfil.com/cordoba/la-juventud-radical-y-la-franja-morada-antes-del-golpe-del-76-aBchj8h112Jx',
    notaAdicional: 'La versión publicada en el diario fue una versión reducida del texto original. Aquí se presenta la versión completa y original del autor.',
    pdfFilename: '7.1- La Juventud Radical y la Franja Morada antes del 24 de marzo.pdf',
    scanPdfFilename: '7.2- AGA_Perfil_L Juventud Radical- 23-03-2025.pdf',
    scanImages: ['/articulos-pdf/7.2- AGA_Perfil_L Juventud Radical- 23-03-2025.pdf'],
    bannerImages: [
      '/imagenes-articulos/Juventud_Radical_1.JPG',
      '/imagenes-articulos/Juventud_Radical_2.jpg',
      '/imagenes-articulos/Juventud_Radical_3.jpg'
    ],
    objectPosition: 'object-top'
  },
  {
    id: 'alfonsin-y-los-intelectuales-parque-norte',
    titulo: 'Alfonsín y los intelectuales: la dimensión liberal igualitaria de Parque Norte',
    linkOriginal: 'https://lanacion.com.ar/ideas/alfonsin-y-los-intelectuales-la-dimension-liberal-igualitaria-de-parque-norte-nid26022026/',
    fecha: '26 Febrero, 2026',
    categoria: 'Ensayos e Historia',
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
    ],
    objectPosition: 'object-[center_20%]'
  },
  {
    id: 'alfonsin-ilustrado-democracia',
    titulo: 'Alfonsín, el ilustrado de la democracia argentina',
    linkOriginal: 'https://www.lanacion.com.ar/opinion/alfonsin-el-ilustrado-de-la-democracia-argentina-nid23032026',
    fecha: '23 Marzo, 2026',
    categoria: 'Ensayos e Historia',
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
    ],
    objectPosition: 'object-top'
  },
  {
    id: 'fantasma-argentino-peru',
    titulo: 'El nuevo fantasma argentino ya no es Venezuela, es Perú',
    linkOriginal: 'https://www.lavoz.com.ar/opinion/nuevo-fantasma-argentino-venezuela-peru_0_wRsPHxCrHj.html',
    fecha: '9 Abril, 2026',
    categoria: 'Análisis Político',
    tiempo: '5 min de lectura',
    extracto: 'La crisis de representación y fragmentación política peruana como una advertencia real para la Argentina frente al desgaste y apatía institucional.',
    medio: 'La Voz del Interior',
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
    categoria: 'Análisis Político',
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
    linkOriginal: 'https://www.infobae.com/opinion/2024/12/04/no-recordamos-a-alfonsin-porque-el-lo-necesite-sino-porque-nosotros-lo-necesitamos/',
    fecha: '4 Diciembre, 2024',
    categoria: 'Columnas de Opinión',
    tiempo: '6 min de lectura',
    extracto: 'Una reivindicación de la vigencia del pensamiento alfonsinista ante una época marcada por antagonismos y la necesidad urgente de consensos y diálogo.',
    medio: 'Infobae',
    pdfFilename: 'Recordamos a Alfonsín no porque él lo necesite, sino porque nosotros lo necesitamos.pdf',
    bannerImages: [
      '/imagenes-articulos/Recordamos_Alfonsin_1.jpg',
      '/imagenes-articulos/Recordamos_Alfonsin_2.jpg',
      '/imagenes-articulos/Recordamos_Alfonsin_3.jpg'
    ],
    objectPosition: 'object-[center_15%]'
  },
  {
    id: 'dia-derechos-humanos-sintesis-alfonsinista',
    titulo: 'Día de los Derechos Humanos. Libertad e igualdad, la síntesis alfonsinista',
    linkOriginal: 'https://www.lavoz.com.ar/cultura/libertad-e-igualdad-la-sintesis-alfonsinista',
    fecha: '10 Diciembre, 2024',
    categoria: 'Columnas de Opinión',
    tiempo: '12 min de lectura',
    extracto: 'El compromiso histórico del radicalismo con los Derechos Humanos y el equilibrio ético y jurídico alcanzado durante la presidencia de Raúl Alfonsín.',
    medio: 'La Voz del Interior',
    pdfFilename: '5.1- Día de los Derechos Humanos. Libertad e igualdad, la síntesis alfonsinista.pdf',
    scanPdfFilename: '5.2- La Voz_08-12-2024.pdf',
    scanImages: ['/articulos-pdf/5.2- La Voz_08-12-2024.pdf'],
    bannerImages: ['/imagenes-articulos/Derechos_Humanos.jpg'],
    objectPosition: 'object-[center_20%]'
  },
  {
    id: 'beatriz-sarlo-club-cultura-socialista',
    titulo: 'Beatriz Sarlo y el Club de la Cultura Socialista',
    fecha: '2024',
    categoria: 'Ensayos e Historia',
    tiempo: '8 min de lectura',
    extracto: 'Un recorrido por la influencia intelectual de Beatriz Sarlo y el impacto del Club de la Cultura Socialista en el pensamiento de centroizquierda en Argentina.',
    medio: 'La Voz del Interior',
    pdfFilename: '6.1- Beatriz Sarlo y el club de la cultura Socialista.pdf',
    scanPdfFilename: '6.2- AGA_La Voz_ Beatriz Sarlo y el club de la cultura socialista- 23-12-2024.pdf',
    scanImages: ['/articulos-pdf/6.2- AGA_La Voz_ Beatriz Sarlo y el club de la cultura socialista- 23-12-2024.pdf'],
    bannerImages: ['/imagenes-articulos/Beatriz_Sarlo.webp']
  },
  {
    id: 'derecho-ciudad-grito-igualdad-libertad',
    titulo: 'El derecho a la ciudad es un grito por la igualdad y la libertad',
    linkOriginal: 'https://rdu.unc.edu.ar/items/987dc8ae-6f6e-4b44-a08f-fe2b50484e83',
    fecha: '2024',
    categoria: 'Columnas de Opinión',
    tiempo: '10 min de lectura',
    extracto: 'Una mirada crítica sobre las problemáticas urbanas en Córdoba bajo el lente de los conceptos del derecho a la ciudad y la justicia espacial.',
    medio: 'La Voz del Interior',
    pdfFilename: '8.1- El derecho a la ciudad es un grito por la igualdad y la libertad- Version completa.pdf',
    scanPdfFilename: '8.2- AGA_La Voz_Derecho a la Ciudad- 10-09-2025.pdf',
    scanImages: ['/articulos-pdf/8.2- AGA_La Voz_Derecho a la Ciudad- 10-09-2025.pdf'],
    bannerImages: ['/imagenes-articulos/Derecho_Igualdad.jfif']
  },
  {
    id: 'keiko-fujimori-clarin',
    titulo: 'Keiko Fujimori: de las derrotas a una victoria ajustada en un país difícil de gobernar',
    fecha: '30 Junio, 2026',
    categoria: 'Análisis Político',
    tiempo: '5 min de lectura',
    extracto: 'Análisis de la trayectoria de Keiko Fujimori, su ajustada victoria presidencial en Perú tras tres derrotas previas, y los complejos desafíos de gobernabilidad en un contexto de inestabilidad y fragmentación.',
    medio: 'Clarín',
    contentFilename: 'keiko-fujimori-clarin.pdf',
    linkOriginal: 'https://www.clarin.com/opinion/keiko-fujimori-derrotas-victoria-ajustada-pais-gobernar_0_qJrEJVxoMh.html',
    bannerImages: ['/imagenes-articulos/keiko.jpg']
  },
  {
    id: 'el-pendulo-colombiano-perfil',
    titulo: 'El péndulo colombiano y el tigre que no sorprende',
    fecha: '13 Junio, 2026',
    categoria: 'Análisis Político',
    tiempo: '6 min de lectura',
    extracto: 'Análisis del panorama electoral en Colombia tras la primera vuelta de las elecciones presidenciales de 2026, el ascenso de liderazgos outsiders y la reconfiguración de la campaña digital.',
    medio: 'Perfil Córdoba',
    contentFilename: 'el-pendulo-colombiano-perfil.pdf',
    linkOriginal: 'https://www.perfil.com/noticias/cordoba/el-pendulo-colombiano-y-el-tigre-que-no-sorprende.phtml',
    bannerImages: ['/imagenes-articulos/pendulo colombiano.jpg']
  },
  {
    id: 'el-precariado',
    titulo: 'El precariado: la “clase” que las encuestas y los políticos no ven',
    fecha: '22 Octubre, 2026',
    categoria: 'Columnas de Opinión',
    tiempo: '5 min de lectura',
    extracto: 'Casi el 38% de los asalariados carece de aportes jubilatorios. El impacto del trabajo informal en las nuevas generaciones y el desafío de un nuevo pacto social.',
    medio: 'La Voz del Interior',
    linkOriginal: 'https://www.lavoz.com.ar/opinion/precariado-clase-encuestas-politicos-ven_0_AN2aQJHBom.html',
    bannerImages: ['/imagenes-articulos/imagen el precariado.webp']
  },
  {
    id: 'lula-el-hijo-del-brasil',
    titulo: 'Lula, el hijo del Brasil: de la pobreza extrema a la conquista del poder',
    fecha: '26 Octubre, 2026',
    categoria: 'Columnas de Opinión',
    tiempo: '4 min de lectura',
    extracto: 'Detrás del cuarto mandato del presidente brasileño hay una historia que desmiente cualquier determinismo: la de una madre analfabeta que se negó a aceptar el destino que la pobreza tenía «escrito» para sus hijos.',
    medio: 'Perfil Córdoba',
    linkOriginal: 'https://www.perfil.com/noticias/cordoba/lula-el-hijo-del-brasil-de-la-pobreza-extrema-a-la-conquista-del-poder.phtml',
    bannerImages: ['/imagenes-articulos/lula.jfif']
  }
];
