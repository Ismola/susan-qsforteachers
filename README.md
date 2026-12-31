# Susan · Quality Support for Teachers

Recreación en Astro de la web de [Quality Support for Teachers](https://www.qsforteachers.com/), con la portada completa y la página Freebie. Referencia consultada el 31 de diciembre de 2026.

## Desarrollo

Node.js 24:

```bash
npm ci
npm run dev
```

- `/`: portada con servicios, precios, presentación, testimonios, FAQ y contacto.
- `/freebie/`: página del cuestionario gratuito.
- `/quiz/`: cuestionario completo con 11 preguntas, tres resultados y formulario local.
- `/contact/`: formulario aislado, basado en la captura proporcionada.

El formulario valida nombre, correo, mensaje y aceptación de privacidad. Confirma la cumplimentación en el navegador; no envía correos ni almacena datos personales.

```bash
npm run build
npm run preview
```

Astro genera la web estática en `dist/`. No necesita servidor de aplicaciones ni base de datos. En el equipo de desarrollo también se puede usar `./scripts/dev.sh`.

## Diseño e interacciones

Las composiciones de escritorio (980 px) y teléfono (320 px) siguen las medidas de la referencia. En teléfonos se utiliza el mismo viewport de 320 px de la original, ampliado por el navegador al ancho del dispositivo. También se conserva el diseño adaptable en ventanas estrechas.

Las imágenes, iconos y fuentes se sirven localmente; su procedencia figura en `scripts/asset-sources.json`. Las posiciones y estilos de la portada están en `src/data/homepage.json`, y las interacciones en componentes Astro: navegación móvil, selector de idioma, carrusel con botones y gesto de deslizamiento, preguntas desplegables y formulario. Los enlaces de reserva, redes sociales y textos legales mantienen sus destinos originales.

## Producción

- Web: <https://susan.ismola.dev/>
- Repositorio: <https://github.com/Ismola/susan-qsforteachers>
- Imagen: `ghcr.io/ismola/susan-qsforteachers:main` para amd64 y arm64.

GitHub Actions compila Astro y publica la imagen Docker con Nginx. Los manifiestos de producción se gestionan en [`Ismola/homelab`, `gitops/apps/susan`](https://github.com/Ismola/homelab/tree/main/gitops/apps/susan). Argo CD aplica la configuración y Argo Image Updater sigue el digest de la imagen. El HTTPRoute usa el Gateway Traefik existente y Cloudflare Tunnel.

```bash
docker build -t susan-qsforteachers .
docker run --rm -p 8080:80 susan-qsforteachers
```

La preferencia del aviso de cookies se guarda en `localStorage`; no se instala analítica ni se realizan suscripciones externas.
