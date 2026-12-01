# EcoAmazónico

Aplicación web desarrollada con **React** y **Vite** enfocada en la **sostenibilidad y el medio ambiente amazónico**, con énfasis en la **preservación de cuencas y riberas del río Amazonas**, la prevención de la **contaminación en ríos y suelos**, la erradicación de la quema y la regulación del **CO₂**.

---

## 1. Tema
**Cuencas, riberas y regulación del CO₂ en la preservación del medio ambiente en el río Amazonas:** plataforma web interactiva sobre contaminación en ríos y suelos, protección ribereña y mitigación de CO₂ (*EcoAmazónico*).

## 2. Línea de investigación
**Tecnologías de la Información y Comunicación (TIC) aplicadas a la preservación del medio ambiente amazónico, gestión de cuencas y riberas, control de contaminación hídrica/edáfica y balance de CO₂.**

## 3. Descripción del problema
La preservación ambiental del río Amazonas se ve amenazada por la degradación de sus cuencas y riberas, la quema de suelos, el vertimiento de residuos y contaminantes hacia el cauce fluvial, y la liberación masiva de CO₂. Al perder vegetación ribereña y quemar materia orgánica del suelo, se destruyen sumideros clave de carbono y aumenta el arrastre de cenizas, sedimentos y tóxicos hacia el río Amazonas.

## 4. Justificación
El desarrollo de **EcoAmazónico** se justifica en la necesidad de mostrar con claridad el papel estratégico de las cuencas, riberas y captura de CO₂ en la preservación del río Amazonas:
- **Relevancia ambiental:** conecta la problemática de contaminación en ríos y suelos con soluciones concretas como fajas ribereñas vivas, agricultura sin quema y preservación de humedales captadores de CO₂.
- **Relevancia tecnológica:** aplica una arquitectura modular con React y Vite que incluye un simulador interactivo de retención de CO₂ y preservación fluvial, carga rápida, diseño responsivo y soporte claro/oscuro.

## 5. Antecedentes
- **RAISG y monitoreo de cuencas amazónicas:** iniciativas socioambientales que evidencian cómo la presión sobre riberas, bosques de galería y suelos impacta la conectividad hídrica y la calidad del agua.
- **Programas de agricultura amazónica sin quema:** experiencias de manejo agroforestal y uso de rastrojos orgánicos que demuestran que es posible recuperar suelos sin recurrir a la roza y quema.
- **Plataformas digitales de educación ambiental:** portales web interactivos que combinan indicadores territoriales, fichas ecológicas y compromisos ciudadanos para sensibilizar sobre contaminación hídrica y conservación.

## 6. Wireframe
Esquema estructural de baja fidelidad que organiza la jerarquía visual de la plataforma:

```text
+-------------------------------------------------------------------+
| NAVBAR: [Logo EcoAmazónico] [Inicio][Sostenibilidad][Ríos y CO2]..|
+-------------------------------------------------------------------+
| HERO: Cuencas, Riberas y Suelos Libres de Contaminación           |
|  [Propuesta + Badges + CTAs]   | [Foto Río + Métricas 2x2]        |
+-------------------------------------------------------------------+
| BANDA INTERACTIVA: ¿Sabías que...? Suelo → Cuenca                 |
|  [Píldoras de temas]           | [Dato destacado + Siguiente]     |
+-------------------------------------------------------------------+
| CONTAMINACIÓN, QUEMA DE SUELOS Y SOLUCIONES SOSTENIBLES           |
|  [Restauración de riberas] [Agricultura sin quema] [Gestión limpia]|
+-------------------------------------------------------------------+
| RÍOS, SUELO Y CO₂ EN EL AMAZONAS (Pestañas)                       |
|  [Contaminación en Ríos] [Contaminación del Suelo] [Cuencas y CO2]|
+-------------------------------------------------------------------+
| BIODIVERSIDAD AMAZÓNICA (Filtros + Modal de ficha ampliada)       |
|  [Todas] [Fauna] [Flora] [Ecosistema] -> 6 fichas con imagen      |
+-------------------------------------------------------------------+
| PILARES (Cuencas, Cero Quema, Control) + COMPROMISO INTERACTIVO   |
|  [Nivel dinámico + barra %]    | [Checklist cero quema y riberas] |
+-------------------------------------------------------------------+
| DOCUMENTACIÓN DEL PROYECTO (Tabs)                                 |
|  [Tema y Problema] [Antecedentes] [Wireframe] [Prototipo] [Prompt]|
+-------------------------------------------------------------------+
| FOOTER: Resumen institucional + Enlaces rápidos                   |
+-------------------------------------------------------------------+
```

## 7. Prototipo
Prototipo web funcional de alta fidelidad implementado en **React 19 + Vite**, que incluye:
- **Hero enfocado en cuencas, riberas y suelos:** vista panorámica fluvial e indicadores de fragilidad del suelo, fajas ribereñas y biodiversidad hídrica.
- **Banda interactiva Suelo → Cuenca:** curiosidades sobre riberas filtradoras, impacto de la quema en la capa fértil y arrastre de cenizas por lluvias.
- **Módulo de contaminación en ríos, suelos y ciclo de CO₂:** pestañas interactivas que detallan fuentes de contaminación hídrica (cenizas, plásticos, mercurio), degradación del suelo (quema, vertederos, agroquímicos) y el rol de cuencas y riberas en la captura y emisión de CO₂.
- **Soluciones sostenibles:** restauración de bosques ribereños, agricultura sin quema y gestión limpia en comunidades ribereñas.
- **Catálogo filtrable de biodiversidad con modal:** fichas con imagen y consejos prácticos de conservación.
- **Pilares y compromiso ciudadano interactivo:** checklist en tiempo real con insignia dinámica de nivel ambiental.
- **Visor integrado de documentación del proyecto:** pestañas para consultar Tema, Línea de investigación, Problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt.

## 8. Prompt
Prompt base utilizado para estructurar el proyecto:

```text
Actúa como desarrollador frontend especializado en React y diseño UI ambiental. Crea la aplicación web "EcoAmazónico" centrada en la sostenibilidad y el medio ambiente amazónico, con foco específico en la preservación de cuencas y riberas del río Amazonas, la contaminación en ríos y suelos, y el rol del CO₂.

Requisitos:
1. Utilizar React + Vite con estructura modular en src/components/ y src/data/.
2. Presentar indicadores clave sobre cuencas, fajas ribereñas, fragilidad del suelo ante la quema y biodiversidad dependiente del agua.
3. Incluir una sección interactiva de curiosidades (suelo → río) y un módulo con pestañas sobre contaminación en ríos, contaminación del suelo y regulación de CO₂ en el río Amazonas.
4. Añadir sección de soluciones sostenibles (restauración de riberas, agricultura sin quema y gestión limpia en comunidades), catálogo filtrable de biodiversidad con modal interactivo, pilares de acción y checklist de compromiso ciudadano.
5. Incluir la ficha documental completa: Tema, Línea de investigación, Descripción del problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt.
6. Incorporar imágenes temáticas, ilustraciones amazónicas decorativas y compatibilidad total con ESLint.
```

---

## Estructura del proyecto

```text
ecoamazonico/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BiodiversitySection.jsx
│   │   ├── CornerDecor.jsx
│   │   ├── CuriositiesSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── PillarsSection.jsx
│   │   ├── PollutionAndCo2Section.jsx
│   │   ├── ProjectDocsSection.jsx
│   │   ├── SectionDivider.jsx
│   │   └── SustainabilitySection.jsx
│   ├── data/
│   │   ├── amazonData.js
│   │   └── projectDocs.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Comandos disponibles

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```
