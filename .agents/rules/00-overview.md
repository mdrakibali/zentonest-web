# Project overview

ZentoNest is a studio website and admin workspace. Its App Router groups cover public pages, auth screens and dashboard pages. Consult the task brief for product behavior and use the route files as evidence of what exists.

- `package.json` and `package-lock.json` define the stack, scripts and resolved versions.
- `components.json` defines the shadcn Base Nova preset, Lucide icons and project aliases.
- `src/app/globals.css` defines semantic light and dark tokens and the font mappings. The root layout loads Manrope, Geist Mono and Noto Sans Bengali.
- `vite.config.ts` connects vinext to Cloudflare. `cloudflare.config.ts` defines the app Worker and auxiliary response-store Worker. Use the existing npm scripts for local development and build verification.
- `next.config.ts` currently serves images unoptimized. The `next/*` imports rely on vinext's compatibility layer and the mappings in `tsconfig.json`.

Keep mock data and simulated interactions distinguishable from live behavior. Add real authentication, persistence, external APIs or other backend work only when it is part of the requested feature and its contract is available.
