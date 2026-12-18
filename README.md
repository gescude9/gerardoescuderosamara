# gerardoescuderosamara.com

Next.js 15 · React 19 · TypeScript · Tailwind v4 · GSAP + ScrollTrigger · Three.js / React Three Fiber · Lenis

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static export in /out (deploys to Vercel or any static host)

## Where to change things
- **All text (EN/ES), awards, degrees, globe cities, ventures, press, books:** `content/site.ts`
- **Portrait / keynote video / media kit:** put files in `public/media/` and set the paths in `media` in `content/site.ts`
- **Social links and contact email:** `links` in `content/site.ts`
- **VR worlds footage:** `WORLD_MEDIA` in `components/Worlds.tsx` (an mp4 per world replaces the illustration)
- **Real 3D headset model:** `components/three/Headset.tsx` (swap `HeadsetModel` for `useGLTF('/models/headset.glb')`)
- **Book covers:** add `cover: '/media/book-1.jpg'` to a book in `content/site.ts`
- **New ventures:** add an object to `ventures.list`

Every item marked `placeholder` shows a visible blue "Placeholder" tag on the site until real material is supplied.

## Notes
- Reduced motion: all scroll sequences become static layouts; grain and smooth scroll are disabled.
- No WebGL: globe, headset and books fall back to static CSS versions.
- Contact form opens the visitor's mail app (mailto). For a real form backend, remove `output: 'export'` in `next.config.mjs` and add an API route, or plug in a form service.
