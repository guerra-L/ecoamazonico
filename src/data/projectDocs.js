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
      'Prototipo web funcional de alta fidelidad construido con React 19 y Vite, ambientado con estética amazónica, ilustraciones botánicas en esquinas y bordes, divisores ondulados y soporte claro/oscuro.',
    modulos: [
      'Hero con enfoque en cuencas, riberas y suelos sanos junto a 4 indicadores clave.',
      'Banda interactiva "¿Sabías que…?" sobre riberas filtradoras, quema de suelos y escorrentía hacia ríos.',
      'Sección interactiva especializada en contaminación de ríos, degradación del suelo y balance de CO₂ en el río Amazonas.',
      'Sección de soluciones sostenibles frente a contaminación en cuencas, quema del suelo y manejo de residuos.',
      'Catálogo filtrable de biodiversidad amazónica con modal interactivo de ficha ampliada y consejos de conservación.',
      'Pilares estratégicos y calculadora en tiempo real de compromiso ciudadano cero quema y protección ribereña.',
      'Visor integrado de documentación del proyecto (Tema, Problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt).',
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
    zone: '1. Header / Navbar + Decoración en Esquínas',
    layout: 'Logo EcoAmazónico (izquierda) + Enlaces por sección (derecha) + marco botánico amazónico',
    height: 'sm',
  },
  {
    zone: '2. Hero: Cuencas, Riberas y Suelos Libres de Contaminación',
    layout: 'Propuesta de valor y CTAs | Panel visual de río amazónico y cuadrícula 2x2 de métricas',
    height: 'lg',
  },
  {
    zone: '3. Banda Interactiva: Curiosidades Suelo → Cuenca',
    layout: 'Selector de datos (Riberas vivas, Quema del suelo, Escorrentía, Aguajales) + tarjeta destacada',
    height: 'md',
  },
  {
    zone: '4. Soluciones frente a Contaminación y Quema',
    layout: '3 tarjetas con imagen (Restauración de riberas, Agricultura sin quema, Gestión limpia)',
    height: 'md',
  },
  {
    zone: '5. Catálogo de Biodiversidad + Pilares y Compromiso',
    layout: 'Filtros + modal de ficha ampliada | 4 pilares estratégicos + checklist con insignia dinámica',
    height: 'md',
  },
  {
    zone: '6. Ficha del Proyecto + Footer',
    layout: 'Pestañas interactivas (Contexto, Antecedentes, Wireframe, Prototipo, Prompt) + pie de página',
    height: 'sm',
  },
]
