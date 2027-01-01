TypeScale: Big headline calm body, clear labels.
60-30-10 Rule: One colour leads the others support.
Three.js Hero: A real 3d object that follows my cursor.
GSAP ScrolTrigger: Every scroll moves the story forward.
Micro Interactions: Every click gets a response.

8-Point Grid: Every gap uses 8, 16, 24, 32px (`gap-2`, `gap-4`, `gap-6`, `gap-8`, `gap-10`, `gap-12`, `gap-16`). Avoid off-grid gaps (`gap-1`, `gap-1.5`, `gap-2.5`, `gap-3`, `gap-3.5`, `gap-5`, `gap-7`, etc.).
Direct Tokens: Import and use tokens from `src/config/themeConfig.ts` (`COLORS`, `FONTS`, `TYPE_SCALE`, `SPACING`, `LAYOUT`, `RADII`) directly — never re-declare hardcoded offsets or redundant alias constants like `const HEADER_HEIGHT = LAYOUT.headerHeight`.