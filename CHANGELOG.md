# CHANGELOG — Landing CRISIL Corporate

Registro de cada cambio y arreglo. Lo más reciente arriba.

## 2026-12-04 · Parte 4b (solo local, SIN publicar)
- Casos reales: Yango (con la foto del brindis), Ullampu (vasos grabados de Navidad, foto y video), COFAR y Alta cocina (bowl globo, sin nombrar al restaurante).
- Nueva fila "Nuestros envases, en góndola": Del Valle (video y foto) y Valerie & Me.
- Franja de marcas: muestra el logo si está en `public/images/marcas/logos/` (ver LEEME.txt); si no, el nombre. Se sumó Ullampu.
- Instagram con fotos nuevas. Se quitó la sección "Cinco pasos, todos a mano".

## 2026-12-04 · Parte 4 (solo local, SIN publicar)
- Portada: se quitó el anuncio del vaso fernetero. "El vidrio de Bolivia vuelve a nacer" ahora es un video del soplado (de RAW 4K FOOTAGE).
- Nueva franja "Empresas que ya trabajaron con nosotros" debajo de la portada: Yango, COFAR, Del Valle, Trato, B&R (`BrandStrip.tsx`; ahí se cargan los logos reales).
- "Casos reales": Yango y COFAR lado a lado, con fotos y botón "Quiero algo así".
- Videos: los 4 reels de proceso (origen, soplo, calma, manos) reemplazan los 6 clips anteriores.
- Se quitó "¿Qué estás buscando crear?".

## 2026-12-04 · Parte 3 (solo local, SIN publicar)
- "Cómo pedir": 4 pasos claros (elige, personaliza, aprueba, recibe) con las imágenes que cambian al bajar, "Paso X de 4" y botón "Empezar mi pedido".
- Rastreo de pedido en una tarjeta pegada a "Cómo pedir".
- Nuevo orden: Portada → Los más pedidos → Cómo pedir → Rastreo → Cotización rápida → ¿Qué buscas crear? → Historia → Videos → Cómo hacemos el vidrio → COFAR → Instagram.
- Portada: anuncio de economía circular sin mencionar basura. Historia: "500+ familias recolectoras con las que trabajamos".

## 2026-12-04 · Parte 2 (solo local, SIN publicar)
- Portada a pantalla completa con 5 anuncios que rotan: Yango, kits de regalo, vaso fernetero, precio mayorista y 500 familias.
- Catálogo corto "Los más pedidos" (fernetero, copa con tu logo, mate, vaso globo, floreros y frasco FR). Botón "Ver todo el catálogo" para abrir el resto. Se cambian en `bestsellers` dentro de `src/lib/catalog.ts`.

## 2026-12-04 · Parte 1 del rediseño (solo local, SIN publicar)
- Portada fija con las copas de Yango (`Hero.tsx`). Reemplaza los anuncios rotativos, la oferta vencida del 30/11, la nieve y el trineo.
- Botones nuevos: redondeados, azul CRISIL, sin mayúsculas ni amarillo.
- Ahora sí cargan las tipografías de la marca (Cormorant Garamond y Manrope, en `public/fonts`).
- El botón flotante de WhatsApp aparece recién al bajar.
- Pendiente antes de publicar: permiso por escrito de Yango para usar su logo y las fotos.

## 2026-10-28 (5) (publicado en main)
- Título de la portada de Halloween: "Vasos de fernet de vidrio soplado para Halloween" (antes "Ferneteras al por mayor…"). El mensaje de WhatsApp usa el mismo nombre.

## 2026-10-28 (4) (publicado en main)
- Portada de Halloween animada: las arañas bajan colgando de su hilo, se mecen y mueven las patas; murciélagos cruzan volando.
- Se quitaron las calabazas, y las arañas y murciélagos fijos de la foto (ahora son animados).
- Cada vez que vuelve a aparecer el anuncio, las arañas vuelven a bajar. Si la persona tiene "reducir movimiento", quedan quietas.
- Archivos: `HalloweenFx.tsx` (nuevo), `AnnouncementCarousel.tsx`, `public/images/promos/fernetero-halloween*.webp`.

## 2026-10-28 (3) (publicado en main)
- La promo mayorista de ferneteras vuelve a tener tema de Halloween: telarañas, arañas, murciélagos, calabazas y confeti, con la foto nueva del vaso y su caja FernetGlass (fondo claro, texto oscuro).
- Mantiene: desde 10 unidades, precio mayorista hasta el 31 de octubre, para fiestas, eventos o regalos.
- La foto nueva también es ahora la foto principal del "Vaso Fernetero" en el catálogo.
- Se borraron las imágenes anteriores de la promo (`promos/fernetero-fiestas*`).
- Archivos: `AnnouncementCarousel.tsx`, `public/images/promos/fernetero-halloween*.webp`, `public/images/productos/fernetero.webp`.

## 2026-10-28 (2) (publicado en main)
- **Portada: Halloween reemplazado por la promo mayorista de ferneteras.** "Ferneteras al por mayor, desde 10 unidades, con precio mayorista, para fiestas, eventos o regalos", válida hasta el 31 de octubre. Imagen nueva con tres ferneteras, confeti y luces (versión vertical para celular). El botón "Pedir precio mayorista" abre WhatsApp al +591 75910264 con el mensaje listo. La fecha se cambia en `src/lib/offers.ts` (PROMO_UNTIL).

## 2026-10-28 (publicado en main)
- **Nuevo número de WhatsApp de ventas:** todos los botones de la página ahora abren WhatsApp con el +591 75910264 (antes iban al número personal). Se cambia en `src/lib/offers.ts`.

## 2026-10-22 (4) (publicado en main el 22/10)
- **Animaciones al hacer scroll:** las secciones aparecen suavemente al llegar a ellas (respeta "reducir movimiento" del celular o computadora).
- **"¿Qué estás buscando crear?":** las dos tarjetas aparecen con efecto pop, una después de la otra. Botón "Ahora no, seguir viendo" que pliega la sección y lleva a "Así creamos tu proyecto".
- **"Así creamos tu proyecto":** misma animación, más fluida (transiciones más largas y suaves).
- **Impacto social:** los números (80, ~500, 100%, 30+) cuentan desde cero al aparecer; Medio ambiente / Innovación / Calidad se deslizan de lado en celular, con puntos.
- **"Cómo hacemos el vidrio"** ahora es una sección propia: la foto queda fija y se funde con la siguiente al bajar, con el paso actual indicado.
- **CRISIL × COFAR:** sección más simple, con título, descripción breve y fotos de los médicos que cambian solas o con flechas.
- **Nuevo orden:** Portada → ¿Qué buscas crear? → Así creamos tu proyecto → Impacto social → Rastrea tu pedido → Catálogo → Videos → Cómo hacemos el vidrio → CRISIL × COFAR → Instagram.

## 2026-10-22 (3) (publicado en main el 22/10)
- **Tarjeta "Regalos corporativos":** vuelve la foto de la entrega a Laboratorios COFAR (cajas Novadol Forte) y el texto menciona el caso.
- **Tarjeta "Vidrio para tu marca":** enfocada a empresas y restaurantes que buscan proveedor de botellas y frascos; foto real de mermeladas Del Valle en góndola (de un video de @crisil.srl).
- **4 botellas nuevas** del catálogo de frascos: FR21 (450 ml), FR13 (400 ml), BT3 (400 ml) y BTM (600 ml), con foto vacía y con producto. Para seguir en 50 productos se juntaron fichas: Línea Floral (vaso + florero XL), Copa Martini (incluye set de 4), Bowls y Compoteras, Colección de Floreros (incluye FN).
- **Nueva sección "Caso real · Laboratorios COFAR"** con las 4 fotos de médicos recibiendo su regalo del Día del Médico.
- **Nueva sección de videos** (6 clips cortos, sin sonido, se reproducen solos al verlos): soplado, templado, de la fábrica a tu mesa, empacando pedidos, envases en góndola y presentación. Se descartaron los videos marcados "AI-generated" por TikTok y el de Carnytek.
- **La historia de impacto social** ahora abre con un video de la fábrica.
- **Adelanto de Instagram @crisilbol** con 5 fotos que llevan al perfil, y enlace en el pie de página.

## 2026-10-22 (2) (publicado en main el 22/10)
- **Halloween primero en la portada:** imagen nueva con fondo negro, el vaso con calabaza, telarañas, arañas y murciélagos (versión vertical aparte para celular). Texto: "Aceptamos pedidos corporativos con diseños personalizados de Halloween hasta el 26 de octubre, para entrega el 31." El botón abre WhatsApp directo.
- **Se quitó el anuncio y la sección del Vaso Fernetero** (el fernetero sigue en el catálogo, en "Bar y regalos"), y la sección aparte de Halloween (queda solo el anuncio de portada).
- **Un solo catálogo:** los envases ahora son una pestaña más ("Envases para tu marca") del mismo catálogo; se eliminó la sección de envases separada.
- **Fotos nuevas** en "Regalos corporativos" (brindis) y "Vidrio para tu marca" (frascos de la portada de COLLECTION 3). Ninguna foto se repite en la página.
- Ya no aparece "vidrio descartado": ahora dice "vidrio reciclado" / "100% reciclado".
- Número de WhatsApp y fechas de Halloween centralizados en `src/lib/offers.ts`.

## 2026-10-22 (publicado en main el 22/10)
- **Portada nueva:** anuncios a pantalla completa con fotos grandes que rotan solos (Impacto social 500 familias, Vidrio 100% reciclado, Soplado a mano, Halloween 2026, Vaso Fernetero). Se editan en `AnnouncementCarousel.tsx`.
- **Catálogo nuevo de 44 productos** (fuente: catálogo CRISIL COLLECTION 3 y fotos de estudio de la carpeta "fotos catalogo"), en 5 categorías: Vasos, Copas, Jarras y sets, Bar y regalos, Hogar y floreros. Cada producto con galería de fotos y medidas. Se juntaron modelos parecidos en una sola ficha (ej. Copas de Champaña CH6/CF/CF2, Sets de Noche A/B/Dúo, Frasco de cocina T4G/T4M/T4P).
- **Nuevos productos:** Mate Vibes, Hielera H1, sets de whisky, cerveceros, martini y copa grande, bowls Aurora, compotera, floreros.
- **Envases:** quedan 6 visibles (FR, FR8, FR9, FR16, M3, FR7); FR1, FR2, FRP y M4 quedan ocultos (`active: false`) para no pasar de 50 productos en total.
- **Español e inglés:** al entrar por primera vez la página pregunta el idioma; se puede cambiar con ES/EN arriba. Los mensajes de WhatsApp siempre llegan en español.
- **Nueva sección "Diario de impacto social"** con fotos reales de la fábrica, cifras (80 empleos, ~500 familias, 100% reciclado) y los 5 pasos de cómo se hace el vidrio.
- **Nuevo orden de la página:** Portada → ¿Qué buscas crear? → Catálogo → Halloween → Vaso Fernetero → Envases → Cómo funciona → Historia → Rastreo.

## 2026-10-21 (publicado en main el 22/10)
- **Sección "Vaso Fernetero CRISIL" (llega a Santa Cruz el 22/10):** galería de 3 fotos, ficha (15 cm, 600 ml, 500 g, incluye caja) y 3 tramos SIN precios visibles (1 a 12 unidades, mayorista desde 24, personalizado con logo desde 25) con botón a WhatsApp. Stock: 60 unidades, pedido ERP CRS-2026-VCD6HN.
- **Sección Halloween 2026:** vaso con calabaza y "Tu logo, tu calabaza, tu vaso", botón a WhatsApp. Oferta especial opcional en `src/lib/offers.ts` (HALLOWEEN_OFFER).
- **Carrusel de anuncios rotativos** en la página principal (Halloween, Vaso Fernetero, Rastreo de pedidos). Pensado para sumar luego el Diario de conciencia social y Nuestro proceso: agregar un objeto a `slides` en `AnnouncementCarousel.tsx`.
- Fechas, cupos y oferta centralizados en `src/lib/offers.ts`.

## 2026-10-21
- **Proceso "Así creamos tu proyecto":** pasos reformulados con textos más claros, centrados respecto a la imagen; se quitaron los números (01, 02…) y los íconos.
- **Envases (Vidrio para tu marca):** la segunda foto (envase lleno) ya no se corta; el carrusel ahora usa formato vertical.
- **Envases:** las tarjetas ya no muestran descripción, medidas ni aplicación sugerida; todo eso queda solo en el botón "Detalle".

## 2026-10-09
- Envases nuevos FR, FR1, FR2, FR8, FR9, FR16, FRP, M3, M4 y FR7 con carrusel de dos fotos (vacío / en uso).
- Foto del paso 4 ("Recibe") en alta calidad.

## 2026-10-03
- Logo del tracking corregido para usar el de la corporativa.

## 2026-10-02
- Sección "Rastrea tu pedido" conectada al ERP (`/track/CRS-AAAA-XXXX`).

## Pendientes conocidos
- Las fotos de los envases están en baja resolución (200–270 px de ancho); conviene reemplazarlas por versiones más grandes.
- Recibir número final de WhatsApp de ventas para el configurador.

## Parte 4c — Casos en una fila, Trato y logos
- "Casos reales": las 4 tarjetas ahora entran en una sola fila en computadora (en celular se deslizan de lado), más chicas y con textos más cortos.
- "Nuestros envases, en uso" (antes "en góndola"): Del Valle (video), Trato (3 fotos que cambian solas) y Valerie & Me.
- Logos reales en la franja de marcas: Yango, COFAR, Del Valle, Trato, Hipermaxi e Illampu (nombre corregido, antes "Ullampu").

## Parte 5 — Toque navideño
- Logo de CRISIL con gorro y barba de Papá Noel (componente `SantaLogo`) en el encabezado y en el pie. Para quitarlo después de Navidad, volver a poner la imagen normal del logo en `index.tsx`.

## Parte 5b — Portada y logo solo con gorro
- Logo con gorro de Papá Noel, sin barba.
- Portada con 5 anuncios, en este orden: 1) Piezas de autor (bowl de restaurante), 2) Yango (logo en cada brindis), 3) Mayoristas y envases (video de la planta, producción por volumen), 4) Kits de regalo, 5) Economía circular.

## Parte 6 — Nuestra historia
- Sección rehecha con la historia de CRISIL: empresa social, fundada en 1991, exporta desde 2001.
- Cifras: 1991, 2001, 80+ personas, 500+ familias.
- "Cómo se hace cada pieza": 4 pasos (rotura y lavado, fundición, transformación, templado y control de calidad).
- Compromisos: medio ambiente y trabajo y familias. Misión y visión al final.
- Textos del caso de restaurante sin afirmar el modelo del bowl.

## Parte 7 — Productos estilo tienda: más pedidos, floreros y jarras juntos
- Una sola sección "Nuestros productos" con grilla compacta de 4 columnas (estilo Zara): sin bordes, foto 3:4, segunda foto al pasar el mouse. Incluye floreros y jarras.
- 2 fotos nuevas de floreros; se retiró la etiqueta roja de una de ellas.
- La card "Colección de Floreros" del catálogo ahora abre con las fotos nuevas.

## Parte 7c — Ajustes de la grilla de productos
- "Florero FN" (fotos: ambiente + foto sola del FN), "Diseño con tu marca", Vaso Urbano, Botella FR13, nueva card "Regalos corporativos personalizados" y Set Mix Río XL; grilla de 5 columnas.
