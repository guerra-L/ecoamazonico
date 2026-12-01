export const PROJECT_METADATA = {
  tema: 'Sostenibilidad y Medio Ambiente Amazónico: plataforma web interactiva para la divulgación de la biodiversidad, problemáticas ambientales y prácticas sostenibles en la Amazonía (EcoAmazónico).',
  lineaInvestigacion:
    'Tecnologías de la Información y Comunicación (TIC) aplicadas a la sostenibilidad ambiental, conservación de ecosistemas y educación ecológica digital.',
  problema:
    'La Amazonía enfrenta presiones constantes como la deforestación, la fragmentación de hábitats, la contaminación de cuencas hídricas y el uso no sostenible de sus recursos. Sin embargo, gran parte de la información ambiental relevante se encuentra dispersa en documentos técnicos complejos o poco accesibles para estudiantes y ciudadanos, lo que dificulta comprender el valor ecológico del bioma y frena la adopción de acciones cotidianas de conservación.',
  justificacion:
    'EcoAmazónico surge para traducir información ambiental estratégica en una experiencia web clara, visual e interactiva. En el plano ambiental, visibiliza especies vulnerables, ecosistemas prioritarios y soluciones como la agroforestería y la bioeconomía comunitaria. En el plano tecnológico, emplea una arquitectura modular en React y Vite que garantiza carga rápida, diseño responsivo y facilidad de mantenimiento para futuras ampliaciones educativas o de monitoreo.',
  antecedentes: [
    {
      title: 'RAISG y MapBiomas Amazonía',
      detail:
        'Iniciativas regionales de monitoreo socioambiental que demuestran cómo el acceso abierto a datos sobre cobertura forestal y presiones territoriales fortalece la conciencia pública y la defensa del bosque.',
    },
    {
      title: 'Programas de bioeconomía amazónica',
      detail:
        'Experiencias productivas basadas en castaña, aguaje y cacao nativo que prueban la viabilidad de generar ingresos locales manteniendo el bosque en pie.',
    },
    {
      title: 'Plataformas digitales de educación ambiental',
      detail:
        'Portales interactivos de divulgación científica que utilizan fichas filtrables e indicadores visuales para acercar conceptos de biodiversidad y sostenibilidad a públicos no especializados.',
    },
  ],
  prototipo: {
    resumen:
      'Prototipo web funcional de alta fidelidad construido con React 19 y Vite, diseñado con una paleta verde amazónica (modo claro y oscuro automático), navegación anclada y diseño responsivo para escritorio y móvil.',
    modulos: [
      'Barra de navegación fija con identidad visual de hoja amazónica y enlaces por sección.',
      'Hero informativo con propuesta de valor y panel de 4 indicadores clave del bioma amazónico.',
      'Sección de desafíos ambientales y soluciones sostenibles (agroforestería, cuencas y energía solar).',
      'Catálogo interactivo de biodiversidad con filtro por categoría (Todas, Fauna, Flora, Ecosistema).',
      'Bloque de pilares estratégicos y calculadora interactiva de compromiso ciudadano en tiempo real.',
      'Visor integrado de documentación del proyecto (Tema, Problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt).',
    ],
  },
  promptBase: `Actúa como desarrollador frontend especializado en React y diseño UI sostenible. Crea una aplicación web informativa llamada "EcoAmazónico" enfocada en la sostenibilidad y el medio ambiente amazónico, utilizando React + Vite con arquitectura modular en src/components/ y src/data/.

Requisitos:
1. Mostrar indicadores clave del bioma amazónico en el Hero.
2. Incluir una sección de desafíos ambientales (deforestación, agua, energía) con soluciones sostenibles.
3. Implementar un catálogo filtrable de biodiversidad (Fauna, Flora, Ecosistema) con estado de conservación, hábitat y rol ecológico.
4. Añadir pilares de acción y un checklist interactivo que calcule el porcentaje de compromiso sostenible del usuario.
5. Incorporar la ficha documental completa del proyecto: Tema, Línea de investigación, Descripción del problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt.
6. Usar diseño limpio en español, paleta ecológica accesible y compatibilidad con ESLint.`,
}

export const WIREFRAME_BLOCKS = [
  {
    zone: '1. Header / Navbar',
    layout: 'Logo EcoAmazónico (izquierda) + Enlaces de navegación por sección (derecha)',
    height: 'sm',
  },
  {
    zone: '2. Hero + Panel de Indicadores',
    layout: 'Columna izquierda: título, resumen y botones CTA | Columna derecha: cuadrícula 2x2 de métricas del bioma',
    height: 'lg',
  },
  {
    zone: '3. Medio Ambiente y Sostenibilidad',
    layout: 'Encabezado + 3 tarjetas en fila (Agroforestería, Cuencas hídricas, Energía limpia)',
    height: 'md',
  },
  {
    zone: '4. Catálogo de Biodiversidad',
    layout: 'Barra de filtros por categoría + rejilla de 6 fichas con estado de conservación',
    height: 'md',
  },
  {
    zone: '5. Pilares + Compromiso Interactivo',
    layout: 'Matriz 2x2 de pilares + panel dividido (barra de progreso % y checklist)',
    height: 'md',
  },
  {
    zone: '6. Ficha del Proyecto + Footer',
    layout: 'Pestañas interactivas (Contexto, Antecedentes, Wireframe, Prototipo, Prompt) + pie de página',
    height: 'sm',
  },
]

