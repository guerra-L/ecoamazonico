import agroforesteriaImg from '../assets/agroforesteria.jpg'
import aguajalImg from '../assets/aguajal.jpg'
import contaminacionRiberaImg from '../assets/contaminacion-ribera.jpg'
import cuencasAguaImg from '../assets/cuencas-agua.jpg'
import delfinRosadoImg from '../assets/delfin-rosado.jpg'
import guacamayoImg from '../assets/guacamayo-escarlata.jpg'
import jaguarImg from '../assets/jaguar-amazonico.jpg'
import quemaCo2Img from '../assets/quema-co2.jpg'
import riberaAmazonicaImg from '../assets/ribera-amazonica.jpg'
import riberaLimpiaImg from '../assets/ribera-limpia.jpg'
import rioAmazonasAereoImg from '../assets/rio-amazonas-aereo.jpg'
import shihuahuacoImg from '../assets/shihuahuaco.jpg'
import sueloQuemaImg from '../assets/suelo-quema.jpg'
import victoriaAmazonicaImg from '../assets/victoria-amazonica.jpg'

export const BIOME_METRICS = [
  {
    id: 'water',
    value: '20 %',
    label: 'Agua dulce en el río Amazonas',
    detail: 'Sus cuencas y riberas alimentan el mayor sistema fluvial del planeta.',
  },
  {
    id: 'co2',
    value: 'Sumidero CO₂',
    label: 'Captura en riberas y várzeas',
    detail: 'Bosques ribereños y humedales retienen CO₂ en vegetación y sedimentos.',
  },
  {
    id: 'riparian',
    value: 'Franja viva',
    label: 'Escudo frente a contaminación',
    detail: 'Las riberas sanas filtran cenizas, plásticos y escorrentía antes del río.',
  },
  {
    id: 'soil',
    value: 'Cero quema',
    label: 'Preservación de suelo y aire',
    detail: 'Evitar la quema frena emisiones de CO₂ y protege la capa fértil del suelo.',
  },
]

export const BIODIVERSITY_CATEGORIES = ['Todas', 'Fauna', 'Flora', 'Ecosistema']

export const BIODIVERSITY_ITEMS = [
  {
    id: 'delfin-rosado',
    category: 'Fauna',
    name: 'Delfín rosado del Amazonas',
    scientificName: 'Inia geoffrensis',
    status: 'En peligro',
    statusTone: 'danger',
    image: delfinRosadoImg,
    imageAlt: 'Delfín rosado emergiendo en aguas tranquilas de un río amazónico',
    habitat: 'Ríos de aguas negras, blancas y lagunas inundables',
    summary:
      'Especie indicadora de la salud fluvial amazónica. Su presencia refleja ecosistemas acuáticos con buena disponibilidad de peces y baja contaminación.',
    ecologicalRole: 'Regula poblaciones de peces y mantiene el equilibrio de los canales fluviales.',
    howToHelp: 'Apoya el monitoreo fluvial comunitario y evita el consumo de productos vinculados a pesca no regulada.',
  },
  {
    id: 'jaguar',
    category: 'Fauna',
    name: 'Jaguar amazónico',
    scientificName: 'Panthera onca',
    status: 'Casi amenazado',
    statusTone: 'warning',
    image: jaguarImg,
    imageAlt: 'Jaguar amazónico caminando junto a un arroyo en la selva tropical',
    habitat: 'Bosques densos de tierra firme y riberas húmedas',
    summary:
      'El mayor felino de América necesita corredores biológicos amplios y sin fragmentación para desplazarse y conservar su diversidad genética.',
    ecologicalRole: 'Depredador tope que equilibra poblaciones de herbívoros y protege la regeneración vegetal.',
    howToHelp: 'Respalda iniciativas de corredores biológicos y turismo de observación responsable.',
  },
  {
    id: 'guacamayo',
    category: 'Fauna',
    name: 'Guacamayo escarlata',
    scientificName: 'Ara macao',
    status: 'Preocupación menor',
    statusTone: 'stable',
    image: guacamayoImg,
    imageAlt: 'Dos guacamayos escarlata posados en una rama del dosel amazónico',
    habitat: 'Dosel de bosques tropicales y colpas de arcilla ribereñas',
    summary:
      'Ave emblemática amenazada localmente por la captura ilegal y la pérdida de árboles maduros donde anida.',
    ecologicalRole: 'Dispersor de semillas de frutos grandes a lo largo de extensas áreas de bosque.',
    howToHelp: 'Rechaza por completo el comercio de fauna silvestre y protege árboles antiguos.',
  },
  {
    id: 'shihuahuaco',
    category: 'Flora',
    name: 'Shihuahuaco',
    scientificName: 'Dipteryx micrantha',
    status: 'Vulnerable',
    statusTone: 'warning',
    image: shihuahuacoImg,
    imageAlt: 'Árbol gigante shihuahuaco con raíces tablares en bosque ribereño amazónico',
    habitat: 'Bosques primarios de llanura amazónica',
    summary:
      'Árbol gigante de crecimiento muy lento que supera los 40 metros de altura y almacena grandes reservas de carbono durante siglos.',
    ecologicalRole: 'Sirve de refugio y sitio de anidación para águilas harpías y guacamayos.',
    howToHelp: 'Exige trazabilidad y certificación forestal antes de adquirir productos de madera.',
  },
  {
    id: 'victoria-amazonica',
    category: 'Flora',
    name: 'Victoria amazónica',
    scientificName: 'Victoria amazonica',
    status: 'Preocupación menor',
    statusTone: 'stable',
    image: victoriaAmazonicaImg,
    imageAlt: 'Hojas flotantes y flor de victoria amazónica en una cocha de agua tranquila',
    habitat: 'Cocha y lagunas tranquilas de agua dulce',
    summary:
      'Nenúfar gigante cuyas hojas flotantes superan 1.5 metros de diámetro y cambian de color durante su floración nocturna.',
    ecologicalRole: 'Brinda sombra, refugio a alevines y microhábitats para insectos polinizadores.',
    howToHelp: 'Promueve la conservación de lagunas amazónicas libres de residuos y contaminación.',
  },
  {
    id: 'aguajal',
    category: 'Ecosistema',
    name: 'Humedales de aguajal',
    scientificName: 'Mauritia flexuosa',
    status: 'Prioritario',
    statusTone: 'info',
    image: aguajalImg,
    imageAlt: 'Humedal de aguajal amazónico con palmeras reflejadas en aguas tranquilas',
    habitat: 'Turberas y suelos permanentemente inundados',
    summary:
      'Ecosistemas dominados por palmeras de aguaje que actúan como inmensos sumideros de carbono y reguladores del agua.',
    ecologicalRole: 'Almacenan carbono subterráneo y proveen frutos clave para fauna y economía local.',
    howToHelp: 'Elige frutos de aguaje cosechados mediante escalamiento sostenible sin talar la palmera.',
  },
]

export const ACTION_PILLARS = [
  {
    id: 'conservacion',
    tag: '01 · Cuencas y Riberas',
    title: 'Protección de fajas ribereñas y cochas',
    description:
      'Restauración de bosques en márgenes de ríos y quebradas para estabilizar orillas, reducir la erosión y filtrar escorrentías contaminadas.',
    highlights: [
      'Reforestación con especies nativas protectoras de orillas',
      'Conservación de cochas y humedales que depuran el agua',
    ],
  },
  {
    id: 'bioeconomia',
    tag: '02 · Suelos sin Quema',
    title: 'Manejo agrícola regenerativo y cero fuego',
    description:
      'Sustitución de la roza y quema por compostaje, cobertura vegetal y sistemas agroforestales que recuperan la fertilidad sin contaminar el suelo.',
    highlights: [
      'Conservación de materia orgánica y microorganismos del suelo',
      'Eliminación de humo, cenizas y arrastre de sedimentos a los ríos',
    ],
  },
  {
    id: 'ecoturismo',
    tag: '03 · Control de Contaminación',
    title: 'Gestión limpia en comunidades ribereñas',
    description:
      'Reducción de quema de basura, separación de residuos en puertos y riberas, y uso de energías limpias para evitar vertimientos tóxicos.',
    highlights: [
      'Puntos de acopio y compostaje comunitario fuera de las orillas',
      'Menor uso de combustibles contaminantes en zonas fluviales',
    ],
  },
  {
    id: 'educacion',
    tag: '04 · Vigilancia Ambiental',
    title: 'Monitoreo ciudadano de suelos y agua',
    description:
      'Educación ambiental enfocada en medir el impacto de la quema y la contaminación en cuencas amazónicas para actuar de forma temprana.',
    highlights: [
      'Guías prácticas de prevención de incendios y cuidado ribereño',
      'Participación juvenil y comunitaria en defensa de las cuencas',
    ],
  },
]

export const SUSTAINABLE_ACTIONS = [
  {
    id: 'cero-quema',
    label: 'Rechazar la quema de suelos, rastrojos y residuos sólidos cerca de riberas y bosques',
    impactPoints: 25,
  },
  {
    id: 'proteger-riberas',
    label: 'Respetar las fajas marginales de ríos y quebradas sin arrojar plásticos, aceites ni desechos',
    impactPoints: 25,
  },
  {
    id: 'suelo-organico',
    label: 'Promover el compostaje y la agroforestería sin fuego para proteger la fertilidad del suelo',
    impactPoints: 25,
  },
  {
    id: 'monitoreo-cuenca',
    label: 'Participar en campañas de limpieza de riberas, reforestación y monitoreo de cuencas',
    impactPoints: 25,
  },
]

export const ENVIRONMENTAL_SOLUTIONS = [
  {
    id: 'cuencas',
    area: 'Cuencas y riberas',
    challenge: 'Erosión de orillas y arrastre de contaminantes hacia ríos y quebradas',
    solution: 'Restauración de bosques ribereños y fajas protectoras',
    image: cuencasAguaImg,
    imageAlt: 'Río amazónico y ribera cubierta de vegetación protectora',
    description:
      'La cobertura vegetal en las riberas actúa como filtro natural que retiene sedimentos, cenizas y residuos antes de que contaminen la cuenca amazónica.',
    benefit: 'Mantiene orillas estables, protege el agua dulce y resguarda la fauna fluvial.',
  },
  {
    id: 'agroforesteria',
    area: 'Quema y suelo',
    challenge: 'Pérdida de nutrientes, incendios y contaminación del suelo por roza y quema',
    solution: 'Agricultura amazónica sin quema y abono orgánico',
    image: agroforesteriaImg,
    imageAlt: 'Sistema agroforestal amazónico sin quema con cobertura vegetal saludable',
    description:
      'Reemplaza la quema de vegetación por manejo de rastrojos, compostaje y árboles de sombra que devuelven nutrientes al suelo amazónico sin emitir humo ni tóxicos.',
    benefit: 'Evita la degradación del suelo y corta la contaminación atmosférica e hídrica.',
  },
  {
    id: 'energia-limpia',
    area: 'Residuos y contaminación',
    challenge: 'Quema de desechos, derrames de combustibles y carga contaminante en riberas',
    solution: 'Gestión limpia y energía solar en comunidades ribereñas',
    image: riberaLimpiaImg,
    imageAlt: 'Estación comunitaria sostenible con paneles solares en ribera del río Amazonas',
    description:
      'Integra microrredes solares y manejo ordenado de residuos sólidos para eliminar la quema a cielo abierto y reducir derrames de combustible en puertos fluviales.',
    benefit: 'Disminuye contaminantes en suelo y agua, fortaleciendo la salud ribereña.',
  },
]

export const AMAZON_CURIOSITIES = [
  {
    id: 'riberas-co2',
    badge: 'Riberas y CO₂',
    stat: 'Doble función',
    image: riberaAmazonicaImg,
    imageAlt: 'Bosque ribereño amazónico denso reflejado sobre aguas tranquilas',
    title: 'Las riberas del río Amazonas capturan CO₂ y filtran el agua',
    detail:
      'Los bosques ribereños e inundables absorben dióxido de carbono (CO₂) durante todo el año y, al mismo tiempo, actúan como barrera natural contra sedimentos y contaminantes.',
    takeaway: 'Preservar las riberas del Amazonas estabiliza el clima y protege la calidad fluvial.',
  },
  {
    id: 'quema-co2-suelo',
    badge: 'Quema y CO₂',
    stat: 'Emisión directa',
    image: quemaCo2Img,
    imageAlt: 'Imagen satelital de columnas de humo por quemas sobre la cuenca amazónica',
    title: 'Quemar el suelo amazónico libera CO₂ y contamina la cuenca',
    detail:
      'La roza y quema destruye la capa orgánica superficial, libera CO₂ almacenado en vegetación y humus, y deja cenizas que las lluvias arrastran hacia quebradas y ríos.',
    takeaway: 'Eliminar el fuego agrícola reduce emisiones de CO₂ y evita la turbidez en el río.',
  },
  {
    id: 'lluvias-cenizas',
    badge: 'Suelo → Río',
    stat: 'Arrastre pluvial',
    image: sueloQuemaImg,
    imageAlt: 'Terreno amazónico rozado con troncos y suelo expuesto por tala y quema',
    title: 'La contaminación del suelo termina en el cauce del Amazonas',
    detail:
      'Residuos plásticos, agroquímicos y cenizas vertidos en suelos cercanos a las orillas son lavados por las lluvias tropicales directamente hacia cochas y afluentes.',
    takeaway: 'Cuidar el suelo de la cuenca es esencial para preservar la vida del río Amazonas.',
  },
  {
    id: 'aguajales-purificadores',
    badge: 'Várzeas y Agua',
    stat: 'Carbono milenario',
    image: aguajalImg,
    imageAlt: 'Humedal de aguajal amazónico rodeado de palmeras en aguas oscuras',
    title: 'Los humedales ribereños guardan CO₂ y depuran el agua',
    detail:
      'Las turberas y aguajales ligados a la cuenca amazónica retienen grandes volúmenes de carbono bajo el agua y amortiguan contaminantes en época de creciente.',
    takeaway: 'Conservar humedales y cochas garantiza agua más limpia y menor CO₂ atmosférico.',
  },
]

export const POLLUTION_AND_CO2_TABS = [
  { id: 'co2', label: 'Cuencas, Riberas y CO₂' },
  { id: 'rios', label: 'Contaminación en el Río Amazonas' },
  { id: 'suelo', label: 'Quema y Contaminación del Suelo' },
]

export const CO2_PRESERVATION_LEVERS = [
  {
    id: 'fajas-riberenas',
    label: 'Proteger y reforestar fajas ribereñas del río Amazonas',
    detail: 'Retiene sedimentos en la orilla y captura CO₂ en árboles nativos ribereños.',
    co2Impact: 35,
    waterImpact: 35,
  },
  {
    id: 'suelo-sin-quema',
    label: 'Eliminar la quema de suelos y rastrojos en la cuenca',
    detail: 'Evita liberar CO₂ a la atmósfera y previene el arrastre de cenizas al río.',
    co2Impact: 35,
    waterImpact: 30,
  },
  {
    id: 'humedales-limpios',
    label: 'Conservar humedales (aguajales/várzeas) y controlar vertimientos',
    detail: 'Mantiene intactos los sumideros milenarios de carbono y reduce plásticos/tóxicos.',
    co2Impact: 30,
    waterImpact: 35,
  },
]

export const POLLUTION_AND_CO2_DATA = {
  rios: {
    kicker: 'Impacto en el río Amazonas y sus afluentes',
    title: 'Principales fuentes de contaminación en ríos y riberas',
    summary:
      'Las cuencas amazónicas reciben cargas contaminantes provenientes tanto de las orillas urbanas como de actividades productivas y quemas en tierra firme.',
    cards: [
      {
        id: 'sedimentos-cenizas',
        tag: 'Escorrentía y Quema',
        title: 'Arrastre de cenizas, sedimentos y agroquímicos',
        image: sueloQuemaImg,
        imageAlt: 'Área deforestada y quemada que expone suelo y cenizas al arrastre pluvial',
        detail:
          'Al quemar o deforestar riberas, las lluvias tropicales arrastran cenizas alcalinas, tierra suelta y restos de fertilizantes o plaguicidas hacia quebradas y cochas.',
        effect: 'Aumenta la turbidez, reduce el oxígeno disuelto y altera el hábitat de peces y delfines rosados.',
      },
      {
        id: 'residuos-aguas',
        tag: 'Presión Urbana Ribereña',
        title: 'Residuos sólidos, plásticos y aguas residuales',
        image: contaminacionRiberaImg,
        imageAlt: 'Acumulación de residuos plásticos y desechos sólidos en la ribera de un río',
        detail:
          'El vertimiento directo de aguas servidas y la acumulación de plásticos en puertos y márgenes fluviales degradan las franjas ribereñas.',
        effect: 'Genera microplásticos, proliferación de patógenos y deterioro de la calidad del agua para las comunidades.',
      },
      {
        id: 'mercurio-hidrocarburos',
        tag: 'Contaminantes Tóxicos',
        title: 'Mercurio y derrames de hidrocarburos',
        image: delfinRosadoImg,
        imageAlt: 'Delfín rosado amazónico en aguas fluviales vulnerables a contaminación tóxica',
        detail:
          'La minería aurífera aluvial y fugas de combustibles de embarcaciones incorporan sustancias persistentes en los sedimentos del lecho fluvial.',
        effect: 'Se bioacumulan en peces y afectan la salud de la fauna y de las poblaciones ribereñas.',
      },
    ],
  },
  suelo: {
    kicker: 'Degradación de la capa orgánica amazónica',
    title: 'Cómo se contamina y empobrece el suelo amazónico',
    summary:
      'El suelo amazónico depende de una delgada capa viva de humus y raíces; alterarla con fuego, químicos o basura rompe su ciclo de regeneración.',
    cards: [
      {
        id: 'roza-quema',
        tag: 'Impacto Térmico',
        title: 'Quema agrícola y pérdida de fertilidad biológica',
        image: sueloQuemaImg,
        imageAlt: 'Suelo amazónico degradado por tala y quema agrícola con restos de troncos',
        detail:
          'El fuego destruye hongos micorrícicos, bacterias benéficas y nutrientes esenciales concentrados en los primeros centímetros del suelo.',
        effect: 'Compacta el terreno, reduce la infiltración de agua y acelera la erosión hacia las cuencas.',
      },
      {
        id: 'basura-quema',
        tag: 'Toxicidad en Orillas',
        title: 'Vertederos abiertos y quema de plásticos',
        image: contaminacionRiberaImg,
        imageAlt: 'Desechos plásticos expuestos sobre suelo cercano a ribera fluvial',
        detail:
          'Incinerar o enterrar plásticos, pilas y envases en suelos cercanos a riberas libera compuestos tóxicos y lixiviados contaminantes.',
        effect: 'Contamina napas freáticas superficiales y suelos agrícolas por años.',
      },
      {
        id: 'agroquimicos-suelo',
        tag: 'Alternativa sin Químicos',
        title: 'Uso intensivo de pesticidas frente a cobertura agroforestal',
        image: agroforesteriaImg,
        imageAlt: 'Cultivo agroforestal sostenible que protege el suelo amazónico sin químicos agresivos',
        detail:
          'Sin árboles de sombra ni abono orgánico, las lluvias intensas lavan los minerales y dejan residuos químicos en el terreno; la agroforestería evita ese desgaste.',
        effect: 'Recupera la fertilidad natural y evita abrir nuevas áreas de bosque.',
      },
    ],
  },
  co2: {
    kicker: 'Equilibrio de carbono en la cuenca del río Amazonas',
    title: 'Cuencas, riberas y regulación de CO₂ en la preservación ambiental',
    summary:
      'Preservar las cuencas y riberas del río Amazonas no solo protege el agua: también es decisivo para retener dióxido de carbono (CO₂) y evitar emisiones por quema.',
    cards: [
      {
        id: 'emision-quema',
        tag: 'Fuente de CO₂',
        title: 'La quema libera carbono almacenado durante décadas',
        image: quemaCo2Img,
        imageAlt: 'Columnas de humo sobre la Amazonía por incendios y liberación de CO2',
        detail:
          'Cuando se queman bosques ribereños, pastizales o materia orgánica del suelo, el carbono retenido en troncos y raíces pasa rápidamente a la atmósfera como CO₂.',
        effect: 'Agrava el calentamiento regional, prolonga sequías y eleva el riesgo de nuevos incendios.',
      },
      {
        id: 'bosques-inundables',
        tag: 'Sumidero Fluvial',
        title: 'Riberas, várzeas y aguajales capturan CO₂ de forma continua',
        image: rioAmazonasAereoImg,
        imageAlt: 'Vista aérea del río Amazonas serpenteando entre bosques densos captadores de CO2',
        detail:
          'La vegetación de las márgenes del río Amazonas y sus humedales inundables absorbe CO₂ mediante fotosíntesis y lo inmoviliza en suelos saturados de agua.',
        effect: 'Funciona como amortiguador climático mientras estabiliza las orillas de la cuenca.',
      },
      {
        id: 'preservacion-doble',
        tag: 'Preservación Integral',
        title: 'Cuidar el río Amazonas protege agua, suelo y balance de CO₂',
        image: riberaAmazonicaImg,
        imageAlt: 'Ribera arbolada conservada en río amazónico con cielo despejado',
        detail:
          'Reemplazar la quema por agroforestería, restaurar fajas ribereñas y controlar vertimientos reduce simultáneamente la contaminación fluvial y las emisiones de carbono.',
        effect: 'Sostiene la biodiversidad del río Amazonas y fortalece la resiliencia climática local.',
      },
    ],
  },
}


