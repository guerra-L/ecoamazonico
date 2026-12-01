# EcoAmazónico

Aplicación web desarrollada con **React** y **Vite** enfocada en la **sostenibilidad y el medio ambiente amazónico**: conservación de la biodiversidad, soluciones frente a desafíos ambientales, bioeconomía comunitaria y educación ecológica digital.

---

## 1. Tema
**Sostenibilidad y Medio Ambiente Amazónico:** plataforma digital interactiva para la divulgación de la biodiversidad, el análisis de problemáticas ambientales y la promoción de prácticas sostenibles en la Amazonía (*EcoAmazónico*).

## 2. Línea de investigación
**Tecnologías de la Información y Comunicación (TIC) aplicadas a la sostenibilidad ambiental, conservación de ecosistemas y educación ecológica digital** (desarrollo de software web orientado al impacto ambiental y divulgación científica accesible).

## 3. Descripción del problema
La Amazonía enfrenta presiones constantes como la deforestación, la fragmentación de hábitats, la contaminación de cuencas hídricas y el aprovechamiento no sostenible de recursos naturales. Sin embargo, gran parte de la información ambiental relevante suele encontrarse dispersa en informes técnicos complejos o poco accesibles para estudiantes, ciudadanos y comunidades locales, lo que limita la concientización, la comprensión del valor ecológico del bioma y la participación activa en acciones de conservación.

## 4. Justificación
El desarrollo de **EcoAmazónico** se justifica por la necesidad de centralizar y presentar información ambiental clave en una interfaz web clara, comprensible e interactiva:
- **Relevancia ambiental:** visibiliza especies vulnerables, ecosistemas prioritarios (como los humedales de aguajal) y alternativas sostenibles como la agroforestería, el monitoreo hídrico y la bioeconomía comunitaria.
- **Relevancia tecnológica:** aplica una arquitectura modular con React y Vite que ofrece carga rápida, diseño responsivo, soporte claro/oscuro y facilidad de escalamiento para futuros módulos de datos o educación ambiental.

## 5. Antecedentes
- **RAISG y MapBiomas Amazonía:** iniciativas regionales de monitoreo socioambiental que demuestran la importancia del acceso abierto a datos sobre cobertura forestal y presiones territoriales.
- **Programas de bioeconomía amazónica:** experiencias productivas basadas en castaña, cacao nativo y aguaje que prueban la viabilidad de generar ingresos manteniendo el bosque en pie.
- **Plataformas digitales de educación ambiental:** portales web de divulgación científica que emplean indicadores visuales y catálogos filtrables para acercar el conocimiento ecológico al público general.

## 6. Wireframe
Esquema estructural de baja fidelidad que organiza la jerarquía visual de la plataforma:

```text
+-------------------------------------------------------------------+
| NAVBAR: [Logo EcoAmazónico]     [Inicio][Sostenibilidad][Bio...]  |
+-------------------------------------------------------------------+
| HERO (2 columnas)                                                 |
|  [Título + Resumen + CTAs]     | [Métricas del Bioma 2x2]         |
+-------------------------------------------------------------------+
| SOSTENIBILIDAD Y MEDIO AMBIENTE                                   |
|  [Tarjeta: Agroforestería] [Tarjeta: Cuencas] [Tarjeta: Energía]  |
+-------------------------------------------------------------------+
| BIODIVERSIDAD AMAZÓNICA                                           |
|  Filtros: [Todas] [Fauna] [Flora] [Ecosistema]                    |
|  [Ficha 1]      [Ficha 2]      [Ficha 3]                          |
|  [Ficha 4]      [Ficha 5]      [Ficha 6]                          |
+-------------------------------------------------------------------+
| PILARES ESTRATÉGICOS (2x2) + COMPROMISO SOSTENIBLE INTERACTIVO    |
|  [Barra de progreso %]         | [Checklist de acciones eco]      |
+-------------------------------------------------------------------+
| DOCUMENTACIÓN DEL PROYECTO (Tabs)                                 |
|  [Tema y Problema] [Antecedentes] [Wireframe] [Prototipo] [Prompt]|
+-------------------------------------------------------------------+
| FOOTER: Resumen institucional + Enlaces rápidos                   |
+-------------------------------------------------------------------+
```

## 7. Prototipo
Prototipo web funcional de alta fidelidad implementado en **React 19 + Vite**, que incluye:
- **Panel Hero e indicadores del bioma:** extensión de bosque tropical, porcentaje de biodiversidad, agua dulce fluvial y pueblos indígenas.
- **Sección de sostenibilidad ambiental:** retos actuales de la Amazonía y sus soluciones sostenibles (agroforestería, monitoreo de cuencas y energía solar comunitaria).
- **Catálogo filtrable de biodiversidad:** fichas de fauna, flora y ecosistemas con nombre científico, estado de conservación, hábitat y rol ecológico.
- **Pilares y compromiso ciudadano interactivo:** checklist en tiempo real que calcula el porcentaje de compromiso sostenible del visitante.
- **Visor integrado de documentación del proyecto:** pestañas para consultar Tema, Línea de investigación, Problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt directamente dentro de la web.

## 8. Prompt
Prompt base utilizado para estructurar el proyecto:

```text
Actúa como desarrollador frontend especializado en React y diseño UI sostenible. Crea una aplicación web informativa llamada "EcoAmazónico" enfocada en la sostenibilidad y el medio ambiente amazónico, utilizando React + Vite con arquitectura modular en src/components/ y src/data/.

Requisitos:
1. Mostrar indicadores clave del bioma amazónico en el Hero.
2. Incluir una sección de desafíos ambientales (deforestación, agua, energía) con soluciones sostenibles.
3. Implementar un catálogo filtrable de biodiversidad (Fauna, Flora, Ecosistema) con estado de conservación, hábitat y rol ecológico.
4. Añadir pilares de acción y un checklist interactivo que calcule el porcentaje de compromiso sostenible del usuario.
5. Incorporar la ficha documental completa del proyecto: Tema, Línea de investigación, Descripción del problema, Justificación, Antecedentes, Wireframe, Prototipo y Prompt.
6. Usar diseño limpio en español, paleta ecológica accesible y compatibilidad con ESLint.
```

---

## Estructura del proyecto

```text
ecoamazonico/
├── public/
├── src/
│   ├── components/
│   │   ├── BiodiversitySection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── PillarsSection.jsx
│   │   ├── ProjectDocsSection.jsx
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
