# WARF · Landing

Landing de **World Animals Rights Foundation** (actividad DAW2). Next.js 16 + Tailwind CSS 4.

## Estructura

- `app/page.tsx` — landing con 8 secciones: Portada, Misión, Principios, Por qué unirse, Comunidad, Qué recibirás por correo, Preguntas frecuentes e Inscripción.
- `app/actions.ts` — Server Actions de alta (`subscribe`) y baja (`unsubscribe`), con validación en servidor.
- `lib/subscribers.ts` — almacenamiento en Upstash Redis (API REST). En desarrollo, sin variables, usa memoria.
- `components/cookie-banner.tsx` — banner informativo (solo hay una cookie técnica). Se reabre desde el pie.
- Páginas legales: `/aviso-legal`, `/privacidad`, `/cookies`, `/condiciones`, `/uso-ia`, `/seguridad`, `/contacto-legal`. Baja: `/baja`.
- `lib/site.ts` — datos de la organización (los desconocidos aparecen como «pendiente de confirmar»).

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue en Vercel

1. Importa el repositorio en Vercel (o `npx vercel`).
2. En el proyecto: **Storage → Marketplace → Upstash (Redis)** → crea la base de datos en una región de la UE (p. ej. Frankfurt) y conéctala al proyecto. Esto crea `KV_REST_API_URL` y `KV_REST_API_TOKEN`.
3. Vuelve a desplegar. Sin esas variables el formulario muestra un error técnico en producción.
4. Comprueba en una ventana privada que la URL abre sin iniciar sesión (desactiva *Deployment Protection* para producción si estuviera activa).

Para probar el formulario usa direcciones de prueba, p. ej. `prueba@example.com`.
