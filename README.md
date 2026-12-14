# sseries.dev

Personal portfolio of SSeries, live at [sseries.dev](https://sseries.dev/).
A notebook-themed Vue 3 site with page-turn route transitions.

## Stack

- Vue 3, Vue Router, TypeScript, Vite
- [page-flip](https://github.com/Nodlik/StPageFlip) for the route page-turn overlay
- Handwriting font: Nanum MiRaeNaMu (SIL OFL), split into Latin and Korean `woff2` subsets

## Editing content

| What | Where |
| --- | --- |
| Projects (home + /projects) | `src/datas/portfolio.ts` → `portfolioProjects` |
| Social / contact links | `src/datas/portfolio.ts` → `socialLinks` |
| Home hero, skill cards | `src/views/HomeView.vue` |
| Skills, About, Contact, Playground copy | `src/views/*View.vue` |
| Title, description, Open Graph tags | `index.html` |

A project without `image` renders a ruled paper placeholder. Put screenshots under `public/`
as `.webp` (about 1280px wide).

## Development

```sh
npm install
npm run dev        # local dev server
npm run build      # type-check + production build
npm run lint
```

Requires Node.js `^20.19.0 || >=22.12.0`.
