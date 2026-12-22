# Web nueva de Agencia Vectorial · lo que Cristian debe aprobar

Revisión del 22 de diciembre de 2026 de la versión nueva (rama `claude/keen-edison-11zn8z` del repo `agenciavectorial`), en celular (390 px de ancho), página por página.
Capturas de cada página en `capturas/` (`todas-las-paginas.jpg` las muestra juntas).

> En las capturas el logo y algunas fotos salen vacíos porque vienen de Cloudinary y esta revisión se hizo sin acceso a ese servicio. En la web publicada sí cargan.

## Cómo está por dentro (revisado, sin problemas)
- 20 páginas públicas revisadas: inicio, páginas web, catálogo o tienda, web para negocios, web empresarial, apps, app para barberías, app para spa, CRM a la medida, redes sociales, paquetes de contenido, creación de marca, precios, portafolio, blog, un artículo del blog, sorteos, aparta tu página, política de privacidad y la página de error.
- **Ninguna se sale de la pantalla** en celular. **Ningún error.** **Ningún enlace interno roto** (todos llevan a una página que existe o a una redirección).
- Todas las fotos tienen texto alternativo (sirve para Google).
- Las 24 páginas viejas que se quitan (landings, cotizadores, precios viejos, vendedor IA y 3 artículos del blog sobre IA) **redirigen a la página nueva que corresponde**. Si un anuncio o un enlace viejo apunta a ellas, el cliente llega bien.
- **Se une con lo publicado sin choques.** Al publicarla se conserva todo lo que hay hoy en agenciavectorial.com, incluido el CRM (/crm) con el tablero del 22 de diciembre y la presentación de VitalMaster.

**Lo que corregí hoy:**
- Los arreglos que pidió Vectorial en su revisión de la web publicada, ya hechos en la nueva:
  - Los títulos de las 42 páginas que pasaban de 60 letras quedaron cortos y como frase normal. En los artículos se quitó «| Agencia Vectorial».
  - Las descripciones de las 15 páginas principales quedaron cortas, con el beneficio y la ciudad al principio.
  - Los PDF de clientes (MaxCool, CapyPlay, Terapia Ocupacional) y la copia de VitalMaster ya no salen en Google.
  - La guía interna del CRM (/CRM.md) ya no se puede abrir.
  - Sorteos tiene título principal.
  - La política de privacidad tiene descripción, dirección canónica e imagen para compartir.
  - El sitemap quedó con fecha de hoy.
  - El salto de la página de inicio no pasa en la versión nueva: medido en 0 en inicio, precios, portafolio, páginas web y apps.
- En celular, el cohete animado del inicio cruzaba por encima de la frase principal y tapaba la lectura un par de segundos. Ya no pasa por el inicio en celular (sigue en las demás secciones y en computador).

---

## Para aprobar

Marca cada punto con ✅ (así está bien), ✏️ (cambiar, y cómo) o ❌ (quitar).

### 1. Publicar la versión nueva
- [ ] ¿Se publica? Al aprobarla se une a `main` y Cloudflare la publica sola en agenciavectorial.com.
- Trae: inicio nuevo con formulario arriba, menú tipo app abajo, secciones plegables, páginas de cada servicio con precio, apps, CRM a la medida, paquetes de contenido, creación de marca, portafolio con categorías y caso de CapyPlay en redes.

### 2. Precios (salen en la web tal cual)
| Servicio | Precio en la web |
|---|---|
| Catálogo o Tienda Online (productos ilimitados) | $990.000 o $250.000 + 12 × $99.900 |
| Web para Negocios | $990.000 o $250.000 + 12 × $99.900 |
| Web Empresarial y Plataformas | $1.250.000 o $250.000 + 12 × $125.000 |
| De contado | 50 % al iniciar, 25 % al entregar, 25 % hasta un mes después |
| Vendedor con IA + CRM (extra del catálogo) | $250.000 + $50.000 al mes |
| App de gestión (extra de la web para negocios) | $150.000 primer mes, luego $50.000 al mes |
| App para barberías / spa / CRM a la medida | 7 días gratis · $150.000 primer mes · luego $50.000 al mes · sin permanencia |
| Redes Despegue · Impulso · Megavendedor | $750.000 · $990.000 · $1.250.000 al mes, pauta aparte |
| Paquetes de contenido 300 · 500 · 750 | $300.000 · $500.000 · $750.000 |
| Logo · Marca completa | $150.000 · $250.000 |

- [ ] ¿Los precios están bien?
- [ ] **Ojo, no coincide:** el copy de los videos de las apps (Vectorial) dice «$50.000 al mes + $150.000 de implementación». La web dice «$150.000 el primer mes ($100.000 de implementación + la mensualidad) y luego $50.000». ¿Cuál es el correcto? Se corrige el otro.
- [ ] Los carruseles de oferta de enero usan los precios de la web. Si cambian, se regeneran.

### 3. Cifras que dice la web
- [ ] El texto para Google dice «**más de 100 negocios impulsados**». [PREGUNTAR] ¿Es real? Si no, se cambia.
- [ ] El portafolio dice «**31 páginas reales**» en el título y «**28 negocios**» en el texto. ¿Cuadran? Si no, se deja una sola cifra.
- [ ] Se quitan 3 artículos del blog sobre IA (ChatGPT, Gemini y Claude; crear imágenes con IA; plan de marketing con IA). Llevan al blog. ¿De acuerdo?
- [ ] Los videos de enero dicen «**14 negocios nuevos desde octubre**» (de Mis Cuentas). ¿Se puede decir así?

### 4. Ofertas que ya vencieron
- [ ] **Sorteos** (/sorteos): dice «Sorteos activos hasta el 21 de noviembre» y «ganadores el domingo 22 de noviembre». ¿Se quita la página, se cambia por los ganadores o se hace un sorteo nuevo de enero?
- [ ] **Aparta tu página** (/aparta-tu-pagina): oferta de aniversario «$1.500.000 → $250.000, últimos cupos, 6 años». ¿Sigue vigente? Si no, se quita o se redirige a precios.

### 5. Cosas de diseño y textos
- [ ] El asesor virtual «David» abre solo un mensaje («¡Hola! Soy David…») que tapa parte del contenido en el blog y el portafolio. ¿Está bien que salga solo o solo cuando lo toquen?
- [ ] Redes sociales: «7 días gratis el primer mes» y «primer mes de 37 días». Se entiende, pero se puede decir más simple: «el primer mes te damos 7 días extra». ¿Lo cambio?
- [ ] El portafolio tiene mucho texto pequeño en celular (etiquetas de cada página). ¿Lo agrando un poco?
- [ ] El blog sale firmado por «Cristian López». ¿Está bien?

### 6. Clientes y privacidad
- [ ] En el portafolio y en el inicio salen páginas de clientes para probarlas. ¿Todos están de acuerdo? (Hato, VetMas y los demás del portafolio).
- [ ] Hay páginas internas de clientes (cuentas de cobro, propuestas, planes y aprobaciones: Eros, Marbar, Bi You, VetMas, Elizabeth, Terapia Ocupacional y otras) que **no salen en Google**, pero se abren si alguien tiene el enlace. ¿Las dejamos así o las paso a /documentos, que no se puede abrir?

### 7. Enlace roto
- [ ] [PREGUNTAR] La barbería del portafolio (labarberia2006.ink) no abre: ¿el cliente renovó el dominio? Si no, se quita el enlace y queda solo la captura.

### 8. Anuncios
- [ ] [PREGUNTAR] ¿Qué enlaces usan los anuncios activos? Todas las páginas viejas redirigen bien, pero conviene poner el enlace nuevo directo para no perder la medición.

---

## Cuando apruebes
1. Se corrige lo que marques con ✏️ o ❌.
2. Se une `keen-edison` a `main` y se publica.
3. Ese mismo día sale el video de la página nueva (`casos-de-exito/videos/agencia-vectorial`) y se vuelve a grabar desde agenciavectorial.com si hace falta.
4. Se cierran las ramas viejas `inicio-v2` y `dreamy-albattani` (lo suyo ya está publicado).
