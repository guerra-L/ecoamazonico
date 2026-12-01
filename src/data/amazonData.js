export const BIOME_METRICS = [
  {
    id: 'area',
    value: '5.5 M km²',
    label: 'Bosque tropical continuo',
    detail: 'Mayor selva tropical del planeta, compartida por 8 países y 1 territorio.',
  },
  {
    id: 'biodiversity',
    value: '10 %',
    label: 'Biodiversidad mundial conocida',
    detail: 'Alberga más de 40 000 especies de plantas y 1 300 especies de aves.',
  },
  {
    id: 'water',
    value: '20 %',
    label: 'Agua dulce fluvial del mundo',
    detail: 'La cuenca amazónica regula ciclos hídricos y lluvias a escala continental.',
  },
  {
    id: 'communities',
    value: '+400',
    label: 'Pueblos indígenas',
    detail: 'Guardianes ancestrales de los ecosistemas y del conocimiento botánico.',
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
    habitat: 'Ríos de aguas negras, blancas y lagunas inundables',
    summary:
      'Especie indicadora de la salud fluvial amazónica. Su presencia refleja ecosistemas acuáticos con buena disponibilidad de peces y baja contaminación.',
    ecologicalRole: 'Regula poblaciones de peces y mantiene el equilibrio de los canales fluviales.',
  },
  {
    id: 'jaguar',
    category: 'Fauna',
    name: 'Jaguar amazónico',
    scientificName: 'Panthera onca',
    status: 'Casi amenazado',
    statusTone: 'warning',
    habitat: 'Bosques densos de tierra firme y riberas húmedas',
    summary:
      'El mayor felino de América necesita corredores biológicos amplios y sin fragmentación para desplazarse y conservar su diversidad genética.',
    ecologicalRole: 'Depredador tope que equilibra poblaciones de herbívoros y protege la regeneración vegetal.',
  },
  {
    id: 'guacamayo',
    category: 'Fauna',
    name: 'Guacamayo escarlata',
    scientificName: 'Ara macao',
    status: 'Preocupación menor',
    statusTone: 'stable',
    habitat: 'Dosel de bosques tropicales y colpas de arcilla ribereñas',
    summary:
      'Ave emblemática amenazada localmente por la captura ilegal y la pérdida de árboles maduros donde anida.',
    ecologicalRole: 'Dispersor de semillas de frutos grandes a lo largo de extensas áreas de bosque.',
  },
  {
    id: 'shihuahuaco',
    category: 'Flora',
    name: 'Shihuahuaco',
    scientificName: 'Dipteryx micrantha',
    status: 'Vulnerable',
    statusTone: 'warning',
    habitat: 'Bosques primarios de llanura amazónica',
    summary:
      'Árbol gigante de crecimiento muy lento que supera los 40 metros de altura y almacena grandes reservas de carbono durante siglos.',
    ecologicalRole: 'Sirve de refugio y sitio de anidación para águilas harpías y guacamayos.',
  },
  {
    id: 'victoria-amazonica',
    category: 'Flora',
    name: 'Victoria amazónica',
    scientificName: 'Victoria amazonica',
    status: 'Preocupación menor',
    statusTone: 'stable',
    habitat: 'Cocha y lagunas tranquilas de agua dulce',
    summary:
      'Nenúfar gigante cuyas hojas flotantes superan 1.5 metros de diámetro y cambian de color durante su floración nocturna.',
    ecologicalRole: 'Brinda sombra, refugio a alevines y microhábitats para insectos polinizadores.',
  },
  {
    id: 'aguajal',
    category: 'Ecosistema',
    name: 'Humedales de aguajal',
    scientificName: 'Mauritia flexuosa',
    status: 'Prioritario',
    statusTone: 'info',
    habitat: 'Turberas y suelos permanentemente inundados',
    summary:
      'Ecosistemas dominados por palmeras de aguaje que actúan como inmensos sumideros de carbono y reguladores del agua.',
    ecologicalRole: 'Almacenan carbono subterráneo y proveen frutos clave para fauna y economía local.',
  },
]

export const ACTION_PILLARS = [
  {
    id: 'conservacion',
    tag: '01 · Conservación',
    title: 'Protección y restauración de bosques',
    description:
      'Impulso a corredores biológicos, monitoreo comunitario frente a la deforestación y recuperación de áreas degradadas con especies nativas.',
    highlights: [
      'Reforestación con árboles nativos de alto valor ecológico',
      'Vigilancia territorial apoyada por comunidades locales',
    ],
  },
  {
    id: 'bioeconomia',
    tag: '02 · Bioeconomía',
    title: 'Aprovechamiento sostenible del bosque en pie',
    description:
      'Fortalecimiento de cadenas productivas como cacao nativo, castaña, aguaje y camu camu bajo manejo responsable y comercio justo.',
    highlights: [
      'Valor agregado en origen sin talar el bosque primario',
      'Ingresos dignos para familias productoras amazónicas',
    ],
  },
  {
    id: 'ecoturismo',
    tag: '03 · Ecoturismo',
    title: 'Turismo regenerativo y de naturaleza',
    description:
      'Experiencias guiadas de bajo impacto en reservas comunales que financian la conservación y revalorizan la cultura local.',
    highlights: [
      'Grupos reducidos y mínima huella ambiental',
      'Guías locales especializados en fauna y flora',
    ],
  },
  {
    id: 'educacion',
    tag: '04 · Educación',
    title: 'Ciencia abierta y conciencia ambiental',
    description:
      'Divulgación de datos ecológicos, guías de campo y formación juvenil para tomar decisiones informadas sobre el territorio amazónico.',
    highlights: [
      'Recursos educativos accesibles sobre biodiversidad',
      'Participación ciudadana en campañas de cuidado hídrico',
    ],
  },
]

export const SUSTAINABLE_ACTIONS = [
  {
    id: 'productos-bosque',
    label: 'Elegir productos de bioeconomía amazónica certificada (castaña, cacao nativo, aguaje)',
    impactPoints: 25,
  },
  {
    id: 'turismo-responsable',
    label: 'Priorizar operadores turísticos comunitarios y respetar la fauna silvestre sin alimentarla',
    impactPoints: 25,
  },
  {
    id: 'consumo-madera',
    label: 'Evitar madera sin certificación de origen legal y apoyar la trazabilidad forestal',
    impactPoints: 25,
  },
  {
    id: 'difusion-ambiental',
    label: 'Compartir información verificada y apoyar proyectos de monitoreo hídrico y reforestación',
    impactPoints: 25,
  },
]

export const ENVIRONMENTAL_SOLUTIONS = [
  {
    id: 'agroforesteria',
    area: 'Suelo y bosques',
    challenge: 'Deforestación por expansión agrícola extensiva',
    solution: 'Sistemas agroforestales amazónicos',
    description:
      'Combinan cultivos como cacao, café o frutales con árboles maderables y nativos para regenerar el suelo sin talar bosque primario.',
    benefit: 'Conserva la cobertura arbórea y diversifica el ingreso rural.',
  },
  {
    id: 'cuencas',
    area: 'Recursos hídricos',
    challenge: 'Alteración y contaminación de ríos y cochas',
    solution: 'Monitoreo comunitario y manejo de cuencas',
    description:
      'Seguimiento participativo de la calidad del agua, protección de bosques ribereños y reducción de plásticos en comunidades fluviales.',
    benefit: 'Protege el agua dulce y la fauna acuática amazónica.',
  },
  {
    id: 'energia-limpia',
    area: 'Transición energética',
    challenge: 'Uso intensivo de combustibles fósiles en zonas aisladas',
    solution: 'Energía solar para comunidades y reservas',
    description:
      'Implementación de microrredes solares para conservación de alimentos, educación y turismo sostenible de bajo impacto.',
    benefit: 'Disminuye emisiones locales y fortalece la autonomía energética.',
  },
]

