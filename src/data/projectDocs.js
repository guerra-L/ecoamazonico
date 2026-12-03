export const PROJECT_METADATA = {
  tema: 'Cuencas, riberas y regulación del CO₂ en la preservación del medio ambiente del río Amazonas frente a la contaminación de ríos y suelos (EcoAmazónico).',
  lineaInvestigacion:
    'Tecnologías de la Información y Comunicación (TIC) aplicadas a la preservación del medio ambiente amazónico, gestión de cuencas y riberas, control de contaminación hídrica/edáfica y balance de CO₂.',
  problema:
    'La preservación ambiental del río Amazonas se ve amenazada por la degradación de sus cuencas y riberas, la quema de suelos, el vertimiento de residuos y contaminantes hacia el cauce fluvial, y la liberación masiva de CO₂. Al perder vegetación ribereña y quemar materia orgánica del suelo, se destruyen sumideros clave de carbono y aumenta el arrastre de cenizas, sedimentos y tóxicos hacia el río Amazonas.',
  justificacion:
    'EcoAmazónico se justifica en la necesidad de mostrar con claridad el papel estratégico de las cuencas, riberas y captura de CO₂ en la preservación del río Amazonas. A través de simuladores, pestañas interactivas y fichas técnicas, conecta la problemática de contaminación en ríos y suelos con soluciones concretas (fajas ribereñas vivas, cero quema y protección de humedales), sobre una arquitectura web modular en React y Vite.',
  antecedentes: [
    {
      title: 'RAISG y monitoreo de cuencas amazónicas',
      detail:
        'Iniciativas socioambientales que evidencian cómo la presión sobre riberas, bosques de galería y suelos amazónicos impacta la conectividad hídrica y la calidad del agua en toda la cuenca.',
    },
    {
      title: 'Programas de agricultura amazónica sin quema',
      detail:
        'Experiencias de manejo agroforestal y uso de rastrojos orgánicos que demuestran que es posible recuperar suelos amazónicos sin recurrir a la roza y quema tradicional.',
    },
    {
      title: 'Plataformas digitales de educación ambiental',
      detail:
        'Portales web interactivos que combinan indicadores territoriales, fichas ecológicas y compromisos ciudadanos para sensibilizar sobre contaminación hídrica y conservación.',
    },
  ],
  prototipo: {
    resumen:
      'Prototipo web funcional de alta fidelidad construido con React 19 y Vite, diseñado sobre una paleta amazónica profunda (verde esmeralda y turquesa fluvial), contornos topográficos de cuenca, tipografía moderna Outfit + Inter y fotografías detalladas.',
    modulos: [
      'Hero con enfoque en cuencas, riberas y control de CO₂ junto a fotografía fluvial e indicadores clave.',
      'Simulador interactivo de preservación (Retención de CO₂ y Preservación del río Amazonas) y pestañas de Cuencas/CO₂, Ríos y Suelo.',
      'Sección de soluciones sostenibles frente a contaminación en cuencas, quema del suelo y manejo limpio en riberas.',
      'Banda interactiva "¿Sabías que…?" sobre riberas filtradoras, quema de suelos, CO₂ y humedales.',
      'Catálogo filtrable de biodiversidad amazónica con fotografía en todas las fichas y modal ampliado.',
      'Pilares estratégicos, checklist ciudadano y visor documental completo del proyecto.',
    ],
  },
  promptBase: `Actúa como desarrollador frontend especializado en React y diseño UI ambiental. Crea la aplicación web "EcoAmazónico" centrada en la sostenibilidad y el medio ambiente amazónico, con foco específico en la preservación de cuencas y riberas del río Amazonas, la contaminación en ríos y suelos, y el rol del CO₂.

Requisitos:
1. Utilizar React + Vite con estructura modular en src/components/ y src/data/.
2. Presentar indicadores clave sobre cuencas, fajas ribereñas, fragilidad del suelo ante la quema y biodiversidad dependiente del agua.
3. Incluir una sección interactiva de curiosidades (suelo → río) y un módulo con pestañas sobre contaminación en ríos, contaminación del suelo y regulación de CO₂ en el río Amazonas.
4. Añadir sección de soluciones sostenibles (restauración de riberas, agricultura sin quema y gestión limpia en comunidades), catálogo filtrable de biodiversidad con modal interactivo, pilares de acción y checklist de compromiso ciudadano.
5. Incluir la ficha documental completa: Tema, Línea de investigación, Descripción del problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt.
6. Incorporar imágenes temáticas, ilustraciones amazónicas decorativas y compatibilidad total con ESLint.`,
}

export const WIREFRAME_BLOCKS = [
  {
    zone: '1. Header / Navbar + Fondo Topográfico de Cuenca',
    layout: 'Logo EcoAmazónico (izquierda) + Enlaces por sección (derecha) + líneas fluviales de fondo',
    height: 'sm',
  },
  {
    zone: '2. Hero: Cuencas, Riberas y Control de CO₂',
    layout: 'Propuesta de valor, ejes temáticos y CTAs | Panel fluvial y cuadrícula 2x2 de métricas',
    height: 'lg',
  },
  {
    zone: '3. Simulador de CO₂ + Cuencas, Ríos y Suelo',
    layout: 'Simulador interactivo con 2 barras (%) + pestañas (Cuencas y CO₂, Ríos, Suelo)',
    height: 'md',
  },
  {
    zone: '4. Soluciones Ambientales y Curiosidades',
    layout: '3 tarjetas fotográficas de soluciones + banda interactiva "¿Sabías que…?"',
    height: 'md',
  },
  {
    zone: '5. Biodiversidad + Pilares y Compromiso',
    layout: 'Filtros + 6 fichas fotográficas con modal | 4 pilares + checklist ciudadano',
    height: 'md',
  },
  {
    zone: '6. Documentación del Proyecto + Footer',
    layout: 'Pestañas interactivas (Contexto, Antecedentes, Wireframe, Prototipo, Prompt) + pie de página',
    height: 'sm',
  },
]
