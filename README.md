# Sikiu Millán · SM Insurance

Versión 1.1 · Landing page bilingüe (ES/EN) creada con React, TypeScript, Vite y CSS Grid. Incluye cuatro categorías principales de seguros: salud (Marketplace / Medicare), vida, accidentes y complementarios.

## Empezar

Necesitas Node.js 22.12+ (se recomienda una versión LTS reciente).

```bash
npm install
npm run dev
```

Abre la dirección que aparezca en la terminal.

## Compilar y publicar

```bash
npm run build
npm run preview
```

La carpeta **dist/** incluida ya está compilada. Puedes publicar sus **contenidos** en un hosting estático, por ejemplo dentro de `public_html` de cPanel. Sube `index.html`, `assets/`, `images/` y `font-licenses/` manteniendo la estructura original. No subas solamente los archivos TSX; el navegador necesita el resultado compilado. No hace falta un servidor Node para hospedar la compilación estática.

Se configuró una ruta base relativa para facilitar el despliegue en un dominio o subcarpeta. Sirve el sitio mediante HTTP/HTTPS; abrir index.html directamente como archivo local puede bloquear módulos de JavaScript.

## Acceso desde la red local

Puedes abrir el sitio desde teléfonos, tabletas u otras computadoras conectadas a la misma red Wi-Fi/LAN.

**Opción rápida (recomendada para el teléfono, usa `dist/` ya compilado):**

- Haz doble clic en `iniciar-red-local.bat`, o ejecuta:

```bash
npm start
# o si PowerShell bloquea npm.ps1:
npm.cmd start
```

El servidor se inicia en `0.0.0.0:8080` (o en el siguiente puerto libre si está ocupado) y muestra primero la dirección **Wi-Fi / Ethernet** (`http://<TU-IP>:8080`) separada de los adaptadores virtuales como WSL/Hyper-V.

**Opción de desarrollo (Vite):**

`vite.config.ts` ya está configurado con `host: true` tanto para `server` (puerto `5173`) como para `preview` (puerto `4173`). Después de ejecutar `npm install`:

```bash
npm run dev
# o
npm run preview
```

En la terminal aparecerá la dirección **Network** para abrir desde la red local.

> Si otro dispositivo no puede conectarse, permite **Node.js** (o el puerto correspondiente) en el Firewall de Windows Defender para redes privadas.

## Organización

- `src/content.ts`: textos y traducciones, teléfono, enlaces sociales, catálogo y funciones de WhatsApp.
- `src/App.tsx`: composición principal y estado de idioma.
- `src/components/`: navegación responsive, portada, coberturas, presentación, FAQ y contacto.
- `src/styles.css`: tipografía, colores, sistema de diseño, estilos responsive y animaciones.
- `src/assets/fonts/`: fuentes locales DM Sans y Playfair Display con sus respectivas licencias OFL.
- `public/images/`: logo, fotografía de portada, fotografía profesional de oficina y tarjeta de presentación originales en WebP.
- `dist/`: versión precompilada lista para hosting.
- `scripts/check.mjs`: comprobaciones de renderizado en ambos idiomas, enlaces y construcción de mensajes.

## Formulario

No existe un backend ni base de datos. Al continuar, el formulario valida el teléfono, arma un mensaje en el idioma seleccionado y abre `https://wa.me/18329883659`. El cliente debe pulsar **Enviar** dentro de WhatsApp; el sitio no afirma que el mensaje fue enviado. Se ofrece un enlace alternativo si el navegador bloquea la apertura de la ventana. El formulario no almacena los datos; WhatsApp gestiona la conversación.

## Cambiar datos y diseño

Edita el objeto `business` en `src/content.ts` para modificar el teléfono, el correo, la licencia, la ubicación o las redes. Edita `copy.es` y `copy.en` para actualizar ambos idiomas. Las cuatro tarjetas se generan desde `serviceIds`. Los colores originales de marca son azul `#004AAD` y verde `#199D66`; cambia los valores de `:root` en `src/styles.css` para personalizar el diseño.

La versión 1.1 usa las cuatro imágenes originales suministradas, almacenadas de forma local en WebP. En el retrato secundario se enmarca solo la fotografía, evitando mostrar el anuncio de inscripción de Medicare 2026 que ya estaba fechado.

## Experiencia móvil

- Portada compacta con texto abreviado, retrato completo y botones de acción.
- Cuadrícula de cuatro coberturas en dos columnas para teléfonos de ancho habitual; en pantallas muy estrechas, filas de una columna.
- Los detalles de cada cobertura se abren en una ficha inferior accesible. Al pulsar Consultar cobertura, se selecciona automáticamente el seguro en el formulario.
- Barra inferior con accesos a asesoría y WhatsApp; desaparece al llegar al contacto o al editar los campos.
- Formulario prioritario, con mensaje adicional desplegable y datos de contacto alternativos debajo.
- Respeto por preferencias de movimiento reducido y áreas seguras de pantalla.

## Comprobaciones

```bash
npm run check
npm run typecheck
```

Se verificaron la compilación, el renderizado estático bilingüe y la vista de escritorio en navegador. Se comprobaron además dos marcos responsive de 390 × 844 y 320 × 640 píxeles en ambos idiomas, sin desbordamiento horizontal. En el navegador se probó el menú móvil, fichas de cobertura, selección automática del seguro, validación de teléfono y mensaje opcional. No se envió ningún mensaje real a WhatsApp ni se realizó una prueba en hardware físico; revisa el sitio publicado en tus dispositivos.

La información de coberturas está redactada como orientación general: beneficios, elegibilidad y disponibilidad dependen del estado, aseguradora y póliza. Antes de publicar, revisa el contenido, la licencia y los requisitos de publicidad y privacidad aplicables a la actividad.
