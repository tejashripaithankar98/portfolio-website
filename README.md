# Tejashri Paithankar: developer portfolio

A single-page portfolio built with Next.js (App Router), TypeScript and Tailwind CSS. GSAP handles the scroll animations and Three.js draws the shape-shifting dots in the hero.

## Run it locally

You need Node.js 22 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Edit the content

All text is in [`src/data/profile.ts`](src/data/profile.ts). The made-up content inside the project demos is in [`src/data/demo-samples.ts`](src/data/demo-samples.ts). In experience bullets, wrap words in `**double asterisks**` to make them bold.

To update the resume, replace `public/Tejashri_Paithankar_Resume.pdf` and keep the same file name.

Skill logos are matched by name in `src/data/skill-logos.ts`, with the drawings in `public/skill-logos.svg`. A skill without a logo still shows in the list.

To change the photo, replace `src/data/tejashri-paithankar.jpg` and keep the same file name.

Theme colors are the CSS variables at the top of `src/app/globals.css`. Fonts are set in `src/app/layout.tsx`.

## Set the site URL

`NEXT_PUBLIC_SITE_URL` is the only environment variable, and it is optional. It sets the public URL used in Open Graph tags and the sitemap. Vercel and Netlify provide their own URL automatically, so you only need it with a custom domain.

To set it locally, copy `.env.example` to `.env.local` and add your URL:

```
NEXT_PUBLIC_SITE_URL=https://example.com
```

On Vercel or Netlify, add it in the project's environment variables. It is read at build time, so redeploy after changing it.

## Deploy

Push the project to a GitHub repository first.

### Vercel

1. Go to https://vercel.com/new and import the repository.
2. With a custom domain, add `NEXT_PUBLIC_SITE_URL` under **Environment Variables**.
3. Select **Deploy**. The default build settings work.

### Netlify

1. Go to https://app.netlify.com/start and import the repository.
2. Netlify detects Next.js. Check that the build command is `npm run build`.
3. With a custom domain, add `NEXT_PUBLIC_SITE_URL` as an environment variable.
4. Select **Deploy**.

## Motion and accessibility

- The cat that watches the mouse is [page-mascot](https://github.com/nilbuild/page-mascot) (MIT, © Kamran Ahmed). Its images are in `public/mascots`.
- With "reduce motion" turned on, GSAP animations don't run and a still drawing replaces the 3D scene. Three.js isn't downloaded.
- The same still drawing shows if WebGL isn't available.
- The 3D scene loads after the page does, and stops rendering when it's off screen.
