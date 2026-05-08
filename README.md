# Astro Starter

Personal boilerplate base for new Astro projects. Pre-configured with Tailwind v4, SEO/Schema.org head components, ESLint, and Prettier so a fresh project starts opinionated rather than empty.

## Getting started

Requires Node `>=24.14.0`.

```sh
npm install
npm run dev
```

Then update `src/data/site.ts` with the project's name, description, contact info, and OG image.

## Project structure

```text
/
├── public/
│   ├── favicon.{ico,svg}
│   └── fonts/Inter.woff2
└── src/
    ├── assets/                  Static assets imported by components
    ├── components/
    │   ├── head/                <head> partials: SEO, fonts, color scheme, JSON-LD schema
    │   └── layout/              Header, Footer
    ├── data/site.ts             Site-wide config (name, description, address, OG)
    ├── layouts/Layout.astro
    ├── lib/                     Shared types and utilities
    ├── pages/
    └── styles/global.css        Tailwind entry
```

## Commands

| Command                | Action                                    |
| :--------------------- | :---------------------------------------- |
| `npm run dev`          | Start dev server at `localhost:4321`      |
| `npm run build`        | Build to `./dist/`                        |
| `npm run preview`      | Build, then preview locally               |
| `npm run format`       | Format all files with Prettier            |
| `npm run format:check` | Check formatting without writing          |
| `npm run astro ...`    | Run Astro CLI (e.g. `astro add`, `check`) |

## Customization checklist

When forking for a new project:

1. Update `name`, `version`, `engines` in `package.json`
2. Fill in `src/data/site.ts`
3. Set `site` in `astro.config.mjs`
4. Replace `public/favicon.*` and the OG image referenced by `site.image`
