# Portafolio · Mell Carbajal

Portafolio profesional (Data & AI Engineering), en español e inglés.

**Stack:** [Astro](https://astro.build), CSS propio, sin frameworks de UI ni rastreadores.
Tipografías: Bricolage Grotesque, Geist y Geist Mono (vía Fontsource).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde editar

- **Todo el texto (ES/EN):** `src/content.ts`. Lo que va entre `[[ ]]` es un dato pendiente y se ve resaltado en el sitio.
- **Foto:** `public/mell.webp` · **CV:** `public/cv-mell-carbajal.pdf`
- **Sistema visual:** tokens en `src/styles/global.css`.
- **Demo interactiva de Quipu:** `src/components/QuipuDemo.astro`.

## Despliegue

Cloudflare Pages o Vercel: framework *Astro*, comando `npm run build`, carpeta `dist`.
