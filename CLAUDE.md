# CLAUDE.md — Rediseño del portfolio de Martín Della Maggiora

> Contexto para Claude Code. Leelo completo antes de tocar cualquier archivo.
> Idioma de trabajo: **español rioplatense** (voseo). Al usuario llamalo **Martín** (o Martooo).
> Escrito el 1/12/2026 a partir de una charla previa con Claude; si algo de acá contradice lo que Martín diga en el chat, manda lo que diga Martín.

---

## 1. Qué estamos haciendo y por qué

Este repo es el portfolio personal de Martín (sitio estático, hoy en HTML + Bootstrap). Funciona, pero se ve como un trabajo práctico: estética "terminal" con fondo degradado azul, tablas de habilidades, mucho texto genérico y foco en hobbies.

**Objetivo:** convertirlo en un portfolio **profesional y coherente con lo que Martín hace hoy**:
desarrollador de software Jr. orientado a **backend (Python/Django), IA aplicada y automatización**, que además construye **productos propios para pymes** (Labutrack, Gestor Stock, Pasá) y ofrece servicios con **Martotech**.

El sitio tiene que servir para dos públicos a la vez:
1. **Reclutadores / empresas** → ver rápido stack, proyectos reales con demo, formación, CV descargable, disponibilidad remota.
2. **Clientes (pymes, gimnasios, comercios)** → entender qué problemas resuelve, ver productos funcionando y poder contactarlo.

**Criterio rector:** que en 10 segundos se entienda *quién es, qué hace, qué construyó y cómo contactarlo*.

---

## 2. Perfil y contenido a usar (fuente: CV de dic 2026)

Usá **este** contenido como fuente de verdad. No inventes experiencia, clientes, métricas ni testimonios. Si falta algo, dejá un `<!-- TODO: Martín -->` y preguntá.

**Identidad**
- Nombre: Martín Della Maggiora
- Titular: *Desarrollador de Software Jr. · IA aplicada · Automatización*
- Ubicación: Marcos Juárez, Córdoba, Argentina — **disponibilidad remota, incorporación inmediata**
- Idiomas: Español nativo · Inglés B2 · Portugués B1

**Sobre mí (base para reescribir, corto)**
Desarrollador Jr. con formación en Programación y experiencia práctica en aplicaciones web, integración de servicios de IA y automatización de procesos. Orientado al backend con Python y Django, bases de datos y APIs REST. Trabajó con reconocimiento facial (Amazon Rekognition) y protección anti-bots (Cloudflare Turnstile). Le interesa usar tecnología para resolver problemas reales y optimizar procesos de negocios chicos.

**Proyectos** (orden sugerido)
1. **Labutrack** — *Proyecto principal · IA aplicada.* Gestión de RRHH y control de asistencia con reconocimiento facial (Amazon Rekognition), protección con Cloudflare Turnstile, dashboards y reportes. Es su Trabajo Final Integrador (desarrollado; presentación pendiente). Stack: Python, Django, BD, APIs REST, Rekognition, Turnstile. Demo: https://labutrack.vercel.app
2. **Pasá** — *En desarrollo.* SaaS (PWA) de control de acceso por QR y gestión de cuotas para gimnasios chicos. Marca propia: violeta `#5B3DF5`, lima `#C6F432`, Poppins/Inter. Mostrarlo como "en desarrollo"; **no** publicar precios ni nombres de gimnasios prospecto. Todavía no tiene demo publicada: existe una **demo en un solo HTML autocontenido** (se entrega junto a este doc como `pasa-demo/index.html`). Plan: copiarla al repo en `/pasa-demo/index.html` para que quede servida por el mismo sitio (`<dominio>/pasa-demo/`) y linkearla desde la card como "Ver demo". Si más adelante se publica aparte, se cambia el link.
3. **Gestor Stock Web** — Gestión de inventario para pequeños negocios: productos, búsqueda, movimientos y actualizaciones de stock. Demo: https://gestorstock-web.vercel.app/
4. **Este portfolio** — Sitio responsive con formulario de contacto integrado a una API externa (Web3Forms). Puede ir como ítem chico o en el footer.

**Experiencia**
- **Martotech** — Soporte técnico y soluciones informáticas (emprendimiento propio, actualidad): desarrollo y mantenimiento de soluciones para pymes, desde el análisis de necesidades hasta las herramientas digitales; asistencia técnica y soporte a usuarios. Instagram: https://instagram.com/martotech.ar
- Profesor particular (autónomo, 2025–actualidad)
- Tutor universitario, UTN Córdoba (2023)
- Atención al cliente y ventas: Kiosco Doña Lucía (2025–2026), Heladería Fridoy (2024–2025) → **mostrar en versión compacta** (una línea, "otras experiencias"), no como habilidad.

**Formación**
- Tecnicatura Universitaria en Programación — UTN Villa María (2025–actualidad). Cursado finalizado; TFI (Labutrack) pendiente de presentación.
- Ingeniería en Sistemas de Información — UTN Córdoba (2020–2023, no finalizada; no hace falta aclararlo de forma negativa, alcanza con las fechas).
- Bachillerato Técnico en Administración de Empresas — IPEM N.º 277 (2019).

**Habilidades** (agrupadas, sin "niveles" tipo Básico/Avanzado)
- Desarrollo: Python, Django, JavaScript, HTML, CSS, Bootstrap, C++
- Bases de datos: MySQL, SQLite, SQL
- Integración: APIs REST, Git, backend
- IA: Amazon Rekognition, reconocimiento facial, integración de APIs de IA, IA generativa
- Automatización y datos: automatización de procesos, procesamiento de datos, reportes
- Competencias: resolución de problemas, pensamiento analítico, depuración de código, trabajo en equipo, comunicación

**Contacto / redes** (ya están en el sitio)
- LinkedIn: https://www.linkedin.com/in/martin-della-maggiora-768b09357/
- GitHub: https://github.com/Mart1nDM
- Instagram personal: https://instagram.com/martindm_21 **(va)**
- Instagram Martotech: https://instagram.com/martotech.ar **(va)**
- Email: **`martindellamaggiora152@gmail.com`** (decidido; reemplazar cualquier mención a hotmail).
- Teléfono/WhatsApp: está en el CV; **no** lo publiques en el sitio salvo que Martín lo pida.

---

## 3. Análisis del portfolio actual

**Stack:** HTML estático multipágina + Bootstrap 5.3.8 y Bootstrap Icons por CDN + `styles.css` propio (~4 KB). Fuentes: Fira Code y Courier Prime (Google Fonts). Formulario con Web3Forms (fetch desde `contacto.html`). Sin build, sin JS propio aparte del form.

**Estructura:**
| Archivo | Contenido |
|---|---|
| `index.html` | Foto fija a la izquierda + "Sobre mí" largo |
| `habilidades.html` | Dos tablas (técnicas / blandas) con niveles |
| `educacion.html` | Tarjetas con logo que despliegan info (collapse) |
| `proyectos.html` | 3 cards: Martotech, Labutrack, Gestor Stock |
| `contacto.html` | Formulario Web3Forms (nombre, email, motivo, asunto, mensaje) |
| `404.html` | Página de error temática |
| imágenes sueltas en la raíz | fotos, logos, banderas, capturas |

**Qué mantener**
- Hosting estático simple (sin backend).
- El formulario con Web3Forms y su lógica de estados (la `access_key` de Web3Forms es pública por diseño; está bien que esté en el front).
- La idea del 404 con humor.
- Un guiño "dev" sutil (fuente mono en etiquetas, cursor `_`) **como acento**, no como estética principal.
- Las fotos de perfil (elegir **una** buena para el hero).

**Qué cambiar / problemas detectados**
- **Navegación en 5 páginas** con nav y footer duplicados a mano → pasar a **una sola página con anclas** (+ 404). Menos mantenimiento, mejor para reclutadores.
- **Layout de escritorio** con `body { height:100vh; overflow:hidden }` y columna con scroll interno: se siente "app", rompe el scroll natural y el foto-panel ocupa 25% de pantalla en todas las páginas.
- **Estética** degradado azul + tablas Bootstrap + texto con sombra → poco profesional y poco legible.
- **Contenido**: "Sobre mí" muy largo y genérico; "Barista" y "Profesor particular" como habilidades; niveles autoevaluados; Martotech presentado como "hobbie".
- **Proyectos**: el botón de Labutrack lleva al perfil de GitHub, no a https://labutrack.vercel.app; falta Pasá; no hay stack ni rol por proyecto; no hay capturas reales.
- **Ortografía**: Técnicatura, Ingles, Portugues, Basico, telefonos, Informatica, hobbie, "Haz clic" (pasar a voseo: "Hacé clic").
- **Assets**: imágenes pesadas (`icon.jpg` 480 KB como favicon, `img4.png` 500 KB, banderas de 230–280 KB), varias sin uso (`img2.jpg`, `img3.jpg`, `img5.jpg`, `img4.png`…), `pdf datos.pdf` con espacio en el nombre. Todo suelto en la raíz.
- **Falta**: CV descargable, meta description / Open Graph (preview al compartir en LinkedIn/WhatsApp), `alt` descriptivos, modo claro/oscuro, accesibilidad de foco/teclado.

---

## 4. Referencias que le gustaron a Martín

Se usan como **inspiración de estructura y tono**, no para copiar textos, imágenes, marca ni código.

### 4.1 https://beawebi.neocities.org/ ("BethsuDev", portfolio de un game dev)
Lo que se pudo leer del sitio:
- **Una sola página, sin menú**, de arriba hacia abajo: foto + nombre + título + idiomas + links → bio corta en primera persona → habilidades agrupadas en 4 líneas con íconos → sección de proyectos → footer.
- **Cada proyecto es un bloque fijo**: miniatura, `Título — Año`, línea **"Stack:"**, una línea con **su rol en el proyecto**, y links "más info".
- Tono **cercano y honesto** (cuenta de dónde viene y qué está haciendo ahora), con pequeños detalles visuales lúdicos (GIFs como viñetas).
- Muy **text-first**: poco adorno, mucha información útil y escaneable.

**Qué tomamos:** el formato de proyecto (año + stack + rol + links), la bio corta y personal, habilidades agrupadas en líneas en vez de tablas, la simpleza de una sola página.
**Qué no tomamos:** la estética retro/Neocities ni los GIFs (Martín quiere algo más profesional).

> ⚠️ No se pudo leer la hoja de estilos (colores/fuentes exactos). Si hace falta, abrí el sitio y revisalo.

### 4.2 https://aimcs.site/?i=1
**Lo que le gustó a Martín (dicho por él):**
1. **La disposición de los bloques de contenido, presentados como las especificaciones de una PC** (tipo ficha técnica: etiqueta → valor, agrupados en bloques). Quiere usar ese mismo formato pero con información sobre él.
2. **Cómo muestra las redes sociales.**

**Análisis (1/12/2026, a partir de capturas de Martín; el sitio tiene certificado SSL autofirmado y no se pudo leer con fetch):**
- **Encabezado de sección:** número chico en mono y color de acento (`05`) + título grande, pesado y en mayúsculas + una línea fina horizontal que corre hasta el borde derecho.
- **Sub-etiqueta de grupo:** mono, mayúsculas, muy espaciada (letter-spacing ~.18em), color de acento, bold (ej. "HARDWARE & PERIPHERALS").
- **Bloque spec (card):** fondo apenas más claro que la página, borde 1px sutil, **sin radio** y con la **esquina superior derecha cortada en diagonal** (chaflán). Adentro, de arriba hacia abajo: tile cuadrado de ~40px relleno con el color de acento y el ícono adentro → etiqueta en mono, mayúsculas, chica, espaciada y gris → valor en sans bold blanco. Van en una fila de columnas iguales (6 en desktop).
- **Variante con sub-paneles:** dentro de una card grande hay paneles más claros con etiqueta mono + valor grande; chips mono chicos con borde; cajas de código con borde punteado y texto mono en acento; botón "COPY" chico con contorno.
- **Redes:** una sola franja de celdas iguales **pegadas** (bordes compartidos, sin espacio entre ellas), fondo más oscuro. Cada celda: ícono en acento → nombre de la red en mono, mayúsculas, espaciado, acento → usuario/handle en sans bold blanco.
- **Footer:** tres columnas en mono chico: copyright (gris) · contacto (acento, centro) · frase (gris).
- **Paleta/fondo:** casi negro azulado, cards gris muy oscuro, acento amarillo, red de líneas tipo "plexus" de fondo.

**Qué adaptamos:** encabezados de sección numerados con línea, sub-etiquetas mono, cards con chaflán + tile de ícono + etiqueta/valor, franja de redes con celdas pegadas, footer en 3 columnas mono. Esquinas rectas en todo el sitio (en vez de radios de 12–16px) para que sea coherente con el chaflán.
**Qué no:** el amarillo (seguimos con el azul), el fondo plexus, textos y marca.

**Cómo lo aplicamos — "Ficha técnica de Martín"** (bloques estilo especificaciones de PC):
```
MODELO        Martín Della Maggiora — Dev Jr. · IA aplicada · Automatización
PROCESADOR    Python / Django (backend)
MEMORIA       MySQL · SQLite · SQL
MÓDULO IA     Amazon Rekognition · APIs de IA · IA generativa
SEGURIDAD     Cloudflare Turnstile
PERIFÉRICOS   JavaScript · HTML · CSS · Git · APIs REST · C++
IDIOMAS       ES nativo · EN B2 · PT B1
UBICACIÓN     Marcos Juárez, Córdoba (AR) — remoto
ESTADO        🟢 Disponible · incorporación inmediata
FIRMWARE      Tecnicatura en Programación — UTN Villa María
```
Las etiquetas son un juego; los valores salen del CV (sección 2). Se puede usar en el hero o como sección propia ("Specs"), y el mismo formato de bloque sirve para la card de cada proyecto (Stack / Rol / Año / Estado).

**Redes:** se muestran como un bloque propio, con ícono, nombre de la red y usuario visible (ej.: `GitHub — @Mart1nDM`), no solo íconos sueltos. Ajustar el estilo a lo que se vea en aimcs.

**Qué no tomamos:** contenido, textos, marca ni código del sitio.

---

## 5. Dirección de diseño propuesta

**Concepto:** *"Dev que construye productos para negocios reales."* Limpio, sobrio, con buena tipografía y mucho aire; los proyectos son los protagonistas. Un acento "terminal" chico para mantener identidad (etiquetas en mono tipo `> proyectos_`).

**Base visual (ajustable después del análisis de aimcs):**
- **Tema oscuro por defecto + claro** (toggle, respeta `prefers-color-scheme`), definido con variables CSS en `:root`.
- Paleta sugerida: fondo casi negro `#0B0D12` / claro `#F7F7F5`; texto `#E8EAED` / `#15171C`; texto secundario `#9AA0A6`; **un solo color de acento** (propuesta: azul `#3B82F6`, heredero del azul actual). Los colores de Pasá (violeta/lima) se usan **solo dentro de la card de Pasá**.
- Tipografía: **Inter** (texto y títulos) + **JetBrains Mono** o Fira Code (etiquetas, stack, detalles). Escala clara: H1 ~48–64px desktop.
- Layout: columna central de ~1100px, grilla de cards para proyectos (1 col mobile, 2 desktop; Labutrack destacado a ancho completo).
- Detalles: bordes 1px sutiles, radios 12–16px, sombras mínimas, hover con leve elevación, aparición suave al scrollear (respetando `prefers-reduced-motion`).
- **Foto de perfil (decidida):** la que Martín pasó, se entrega junto a este doc como `assets/img/perfil.png` (cuerpo entero, remera negra, brazos cruzados, fondo gris claro liso). Convertirla a WebP (< 150 KB) y recortarla según el layout (busto para el hero si hace falta, con `object-position: top`). El fondo gris claro combina con ambos temas; en oscuro, ponerla dentro de una tarjeta/marco.
- **La foto tiene que poder cambiarse fácil:** una sola ruta (`assets/img/perfil.webp`) usada en un solo lugar del HTML, más un comentario `<!-- FOTO: reemplazá assets/img/perfil.webp para cambiarla -->`. Cambiarla = pisar el archivo, sin tocar código. Explicale esto a Martín cuando lo implementes.

**Stack (decidido):** HTML + CSS propio + JS vanilla, **sin Bootstrap** ni Bootstrap Icons (íconos en SVG inline). Sin frameworks ni build.

---

## 6. Secciones del nuevo sitio (una página)

1. **Header fijo**: nombre/logo "MDM" · links a anclas (Proyectos, Experiencia, Sobre mí, Contacto) · toggle de tema · botón "Descargar CV".
2. **Hero**: foto (`perfil.webp`), nombre, titular, una frase de valor (ej.: "Construyo sistemas web con Python e IA para que los negocios chicos trabajen mejor"), badges (Remoto · Disponible ya · ES/EN/PT), CTAs: *Ver proyectos* / *Contactame*. Iconos LinkedIn/GitHub.
2b. **Specs** (ficha técnica estilo PC, ver 4.2). Puede ir pegada al hero.
3. **Proyectos** (sección principal): Labutrack destacado → Pasá (en desarrollo) → Gestor Stock. Cada card: captura, nombre, año, una línea de problema que resuelve, **Stack**, **Rol**, links (Demo / Código). Formato inspirado en beawebi.
4. **Servicios / Martotech** (para clientes): 3 bloques cortos — Sistemas web a medida, Automatización e IA, Soporte técnico — con link a Martotech.
5. **Experiencia**: timeline compacta (Martotech, profesor particular, tutor UTN, otras experiencias en una línea).
6. **Formación**: Tecnicatura (con TFI Labutrack), Ingeniería en Sistemas, Bachillerato.
7. **Habilidades**: grupos en chips (Desarrollo, BD, IA, Automatización, Herramientas) + idiomas.
8. **Sobre mí**: 3–4 líneas personales (docencia, emprendedor, aprendizaje continuo).
9. **Contacto**: texto corto + formulario Web3Forms (reutilizar lógica actual) + bloque de redes: Email (gmail), LinkedIn, GitHub, Instagram personal, Instagram Martotech.
10. **Footer**: © 2026 Martín Della Maggiora · redes · "Hecho a mano con HTML/CSS".
11. **404.html**: mantener el chiste, con la nueva estética.

---

## 7. Estructura de archivos propuesta

```
/
├── index.html
├── 404.html
├── CNAME               # solo si se usa un dominio/subdominio propio (sección 11)
├── pasa-demo/index.html # demo autocontenida de Pasá
├── CLAUDE.md
├── assets/
│   ├── css/styles.css
│   ├── js/main.js          # tema, menú mobile, animaciones, formulario
│   ├── img/                # perfil.webp, proyectos/*.webp, og-image.png
│   ├── icons/favicon.svg (+ png 32/180)
│   └── cv/CV-Martin-Della-Maggiora.pdf
└── (las páginas viejas habilidades/educacion/proyectos/contacto.html se eliminan al final; ver paso 9)
```

---

## 8. Plan de trabajo (paso a paso)

Trabajá **en una rama** (`rediseno-portfolio`), commits chicos por paso, y mostrale a Martín cada avance visible antes de seguir.

0. **Analizar aimcs.site** y completar la sección 4.2. Las decisiones de Martín ya están en la sección 10.
1. **Ordenar assets**: crear `assets/`, mover/renombrar imágenes usadas, convertir a WebP, borrar las que no se usan (listar antes y confirmar con Martín), agregar el CV en PDF.
2. **Base**: `index.html` semántico (`header/main/section/footer`), variables CSS, reset, tipografías, tema claro/oscuro.
3. **Header + Hero** responsive, con menú mobile.
4. **Proyectos** con las cards y Labutrack destacado. Pedirle a Martín capturas reales (o sacarlas de las demos).
5. **Servicios, Experiencia, Formación, Habilidades, Sobre mí.**
6. **Contacto**: portar el formulario Web3Forms a `main.js`, con validación, estados y mensajes en voseo.
7. **SEO y compartir**: `<title>`, meta description, Open Graph/Twitter card con `og-image`, favicon, `lang="es"`.
8. **Pulido**: animaciones sutiles, `prefers-reduced-motion`, foco visible, contraste AA, revisión ortográfica.
9. **Limpieza**: eliminar páginas viejas y CSS/Bootstrap sin uso; actualizar 404. (Si el sitio ya está indexado, evaluar redirecciones de las URLs viejas a `index.html#seccion`.)
10. **QA y deploy**: probar en 375px, 768px y 1440px; Lighthouse; publicar y revisar el preview al compartir el link.
11. **Link**: renombrar el repo (opción A, sección 11) y, si Martín quiere, gestionar el subdominio gratuito (opción B).

---

## 9. Criterios de terminado

- [ ] Una sola página + 404, sin Bootstrap.
- [ ] Bloque "Specs" estilo ficha de PC y bloque de redes (ver 4.2).
- [ ] Foto cambiable pisando un solo archivo.
- [ ] Demo de Pasá accesible en `/pasa-demo/`.
- [ ] Repo renombrado a `mart1ndm.github.io` (o el link que se haya elegido en la sección 11) y rutas relativas funcionando.
- [ ] Todo el contenido sale del CV (sección 2); sin datos inventados; sin errores de ortografía; voseo consistente.
- [ ] Labutrack, Pasá y Gestor Stock con stack, rol y links correctos (Labutrack → labutrack.vercel.app).
- [ ] CV descargable y un único email de contacto.
- [ ] Formulario de contacto funcionando (envío real probado).
- [ ] Responsive sin scroll horizontal en 375px; navegación por teclado y foco visible.
- [ ] Tema claro y oscuro con contraste AA.
- [ ] Lighthouse ≥ 90 en Performance, Accessibility, Best Practices y SEO (mobile).
- [ ] Peso total de la página < 1 MB; imágenes en WebP.
- [ ] Preview correcto al compartir el link (Open Graph).
- [ ] Martín revisó y aprobó la versión final.

---

## 10. Decisiones tomadas con Martín (1/12/2026)

1. De aimcs.site: bloques de contenido estilo **specs de PC** con info sobre él + **display de redes**. (Ver 4.2.)
2. Email: **gmail**.
3. **Sin Bootstrap.**
4. Foto: la adjunta (`assets/img/perfil.png`), **con opción de cambiarla fácil**.
5. Pasá no tiene demo publicada: se sirve el HTML de demo desde el mismo repo en `/pasa-demo/`.
6. Instagram personal **y** Martotech: van los dos.
7. Hosting: **GitHub Pages**, hoy en https://mart1ndm.github.io/PORTFOLIO/. Quiere un link más lindo y fácil de recordar, **siempre gratis** (ver sección 11).

**Actualización 1/12/2026 (más tarde):**
8. Foto: **no** la foto real. Va una **ilustración cuadrada estilo caricatura hecha con IA** en `assets/img/perfil.webp` (mientras tanto hay un placeholder "MDM_").
9. **CV no descargable**: el PDF tiene su dirección real. Se pide por el formulario (motivo "Pedido de CV"). El PDF se sacó del repo.
10. Proyectos: Labutrack → sitio https://labutrack.vercel.app · Gestor Stock → https://gestorstock-web.vercel.app/ (Martín dice que no está en funcionamiento, se muestra igual con captura) · **Tuflor** (nuevo) → https://tuflor.vercel.app/ (repo `regalar-flores`). Stacks sacados de los repos públicos.
12. Labutrack (TFI) es **grupal**. Pasá: stack "PWA · QR" está bien. Gestor Stock: el proyecto de Supabase (plan gratis) se pausó solo → card con estado "En pausa" y una nota. Habilidades: se suman Next.js, TypeScript, FastAPI y Supabase.
11. Textos que Martín editó a mano y hay que respetar: frase del hero sin "con Python e IA", idiomas en tres líneas en Specs, Ubicación "Presencial & remoto", footer sin "Hecho a mano".

## 11. Link más lindo (gratis)

Hoy: `mart1ndm.github.io/PORTFOLIO/` (largo, con mayúsculas y `/PORTFOLIO/`).

**Opción A — Paso inmediato, 2 minutos (recomendado hacerlo sí o sí):**
Renombrar el repo a **`mart1ndm.github.io`** (GitHub → Settings → Repository name). GitHub lo publica como sitio de usuario en la raíz: **https://mart1ndm.github.io**. El link viejo deja de funcionar, así que actualizar LinkedIn, CV y redes. Ojo: con el sitio en la raíz, revisar que todas las rutas sean relativas (`assets/...`), no absolutas a `/PORTFOLIO/`.

**Opción B — Subdominio de dev gratuito: `martindm.is-a.dev`** (recomendada como "link lindo")
- is-a.dev regala subdominios a desarrolladores. Se pide con un Pull Request a su repo de GitHub (un archivo JSON con el subdominio y el destino), y lo revisan a mano (puede tardar de días a un par de semanas).
- Se apunta a GitHub Pages con un CNAME a `mart1ndm.github.io` y en el repo se agrega un archivo `CNAME` con `martindm.is-a.dev`; después activar "Enforce HTTPS" en Settings → Pages.
- Antes de hacerlo: leer las reglas actuales en su repo/documentación (cambian) y elegir el nombre (`martindm`, `martin-dm`, `mdm`…) con Martín.

**Otras opciones gratis (menos recomendadas):**
- `martindm.vercel.app` / `martindm.netlify.app` / `martindm.pages.dev`: gratis e inmediatas, pero implica mover el deploy fuera de GitHub Pages.
- Dominio propio (`martindm.com.ar`, `.dev`, etc.): el más profesional, pero **no es gratis** (pago anual). Dejarlo para cuando Martín quiera invertir; si lo compra, se conecta igual que la opción B.

**Pasos sugeridos:** A ahora → B en paralelo → cuando B esté aprobado, actualizar LinkedIn, CV, firma de mail y redes con el link nuevo.

---

## 12. Reglas para Claude en este repo

- Hablá en español rioplatense; explicá los cambios en criollo, sin jerga innecesaria.
- No inventes contenido profesional (clientes, métricas, testimonios, años). Ante la duda, `TODO` + pregunta.
- No borres archivos sin listarlos antes y tener el OK de Martín.
- No hagas push ni merge sin que Martín lo pida.
- Cada vez que Martín termine un proyecto nuevo (ej.: Pasá), se agrega una card siguiendo el mismo formato.
