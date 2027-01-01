# Convico Platform

Web platform for **Convico: Live your story** — interactive AI storytelling, serialized fiction discovery, Vico AI Studio showcase, interactive 3-turn story previews, company pages, contact workflow, and legal documentation.

## Tech Stack

- **Framework:** React 19 + TypeScript 5.8
- **Bundler:** Vite 6
- **Routing:** React Router 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** GSAP 3 + ScrollTrigger
- **Icons:** `lucide-react`

> **Note:** `three` and `@types/three` remain in `package.json` but are not currently imported by the codebase.

## Getting Started

```bash
npm install
npm run dev
```

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run typecheck` | Run strict TypeScript type-checking (`tsc --noEmit -p tsconfig.app.json`) |
| `npm run build` | Type-check project references and build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

## Environment Variables

No environment variables are currently required to run or build the project. Static application metadata (store URLs, emails, corporate details, and social links) is centralized in `src/config/appConfig.ts`.

## Folder Structure

```text
src/
├── app/
│   ├── layouts/              # MainLayout, Navbar, Footer, ScrollToTop
│   ├── routes/               # Lazy-loaded AppRoutes & StoriesParamResolver
│   └── App.tsx               # Root shell and modal state orchestration
│
├── components/
│   ├── common/               # Reusable UI primitives (Modal, ConvicoLogo, CustomSelect, PreloadImage, SectionHeader)
│   ├── motion/               # Animation wrappers (ParallaxLayer, Preloader, ScrollReveal, WordReveal)
│   └── shared/               # Cross-feature UI (AppDownloadModal)
│
├── features/
│   ├── home/                 # Landing page sections, constants, and HomePage
│   ├── stories/              # Catalog, filters, hero carousel, genres, and story detail views
│   ├── characters/           # Character card, data, types, and unrouted character pages
│   ├── story-preview/        # Simulated 3-turn chat stage, modal, session hook, and engine service
│   ├── company/              # About, Vision, Team, and Investors pages + data
│   ├── contact/              # Contact form hook, validation, Gmail draft summary, and page
│   └── legal/                # Privacy Policy & Terms data, types, block renderer, scrollspy TOC
│
├── config/                   # appConfig.ts, navigationConfig.ts, themeConfig.ts
├── hooks/                    # Shared hooks (useEscapeKey, useParallax, useScrollReveal)
├── lib/                      # Third-party setup & helpers (gsap.ts, imagePreloader.ts)
├── pages/                    # Generic fallback pages (NotFoundPage)
├── styles/                   # Global Tailwind v4 tokens & utility classes (index.css)
├── utils/                    # Pure utilities (mail.ts, motion.ts, scroll.ts, validation.ts)
├── main.tsx                  # React DOM entry point
└── vite-env.d.ts
```

## Architectural Conventions

- **Naming:** Components use `PascalCase.tsx`, hooks use `useFeatureName.ts`, utilities use `camelCase.ts`, services use `featureService.ts`, constants use `featureConstants.ts`, data modules use `featureData.ts`, types use `feature.types.ts`, and configs use descriptive `*Config.ts` names.
- **Separation of concerns:** Presentation components delegate state orchestration, validation, filtering, and persistence to dedicated hooks (`useStoryFilters`, `useStoryPreviewSession`, `useContactForm`, `useActiveSectionObserver`) and services (`storyEngineService`).
- **Code splitting:** Secondary routes and modal overlays (`AppDownloadModal`, `StoryPreviewModal`) are lazy-loaded via `React.lazy()` and `Suspense`. Vendor bundles (`react-vendor`, `gsap-vendor`) are split in `vite.config.ts`.
- **No circular dependencies:** Shared `utils/`, `config/`, `lib/`, and `components/` never import from `features/` (except `AppDownloadModal`, which lives in `components/shared/`).
- **Accessibility & motion:** Reduced-motion checks are centralized in `src/utils/motion.ts` and respected across CSS, GSAP, and scroll utilities.

## Adding New Features or Shared Components

1. **New feature:** Create `src/features/<feature-name>/` with only the subdirectories you need (`components/`, `hooks/`, `services/`, `data/`, `constants/`, `types/`, `pages/`). Register lazy-loaded routes in `src/app/routes/AppRoutes.tsx`.
2. **New shared UI primitive:** Add it under `src/components/common/` with well-defined props and no feature-specific data imports.
3. **New utility or config value:** Place pure helpers in `src/utils/` and global metadata or navigation links in `src/config/`.

## Known Notes

- `src/features/characters/pages/CharactersPage.tsx` and `CharacterDetailPage.tsx` are retained in the codebase, while `/characters` routes are not currently mounted in `src/app/routes/AppRoutes.tsx` (note that `CharacterCard` links to `/characters/:slug`).
- The web story preview and investor enquiry forms are local client-side simulations with no backend API endpoint wired yet.
