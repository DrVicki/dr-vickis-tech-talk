# Dr. Vicki's Tech Talk architecture

## Existing application

Static, client-only React 19 and TypeScript publication built with Vite, Tailwind CSS 4, Wouter, lucide-react, and Prism.js. Reuse the existing dependencies and framework. Vite serves the client on port 3000; the managed `web` development command runs `pnpm dev --host 0.0.0.0 --port 3000 --strictPort` from the project root.

`client/src/lib/content.ts` owns the ordered article list and shared content types. `skillsphere-posts.ts` preserves imported posts. The first article drives the homepage feature. Shared article rendering lives in `ArticlePage.tsx`; homepage cards and header search consume the same content. RSS is static XML styled by the existing XSL reader page.

The AI-agent post uses an isolated `AgentArchitectureExplorer` component before the narrow reading column. A typed source-data module owns thirty deterministic records, the eight repository chapter parts, pure filtering, and verdict counts. The explorer adds accessible filters, outcome-chart buttons, project selection, and a single native video player that starts paused. A dialog displays the completed static diagram at reading size. No model execution, backend, or new paid dependency is required. Source GIFs are faithfully converted to H.264 MP4 files at their original dimensions, with first-frame JPEG posters and a retained MIT notice. Only the selected video is loaded; media uses the existing dual-target path convention. The attributed source overview remains uncropped and uses its original six visual themes, distinguished from the chapter-part filters.

## Design and voice

Preserve the established editorial-publication visual identity: deep navy, cream paper, cyan accents, generous reading space, strong display headlines, and textured original cover illustrations. Keep responsive card aspect ratios to avoid image-loading layout shifts. Writing is practical, clear, and grounded in source documentation, without unsupported experience claims or promotional hype.

A compact homepage learning callout at `#skillsphere` links to SkillSphere Workforce Skills Development. The same external destination appears in the shared footer on every page. Both links preserve the blog tab, use safe new-tab attributes, and identify the new-tab behavior accessibly. Existing header navigation and retired SkillSphere source-post links remain unchanged.

## Routes and assets

Primary routes are `/`, `/about`, and `/post/:slug`, declared in `client/public/manus-routes.json`. Existing Wouter routing and hash scrolling remain intact. Public media uses stable Manus Storage paths on Manus deployment and `BASE_URL`-aware repository-local `assets/media` paths on GitHub Pages. Store new optimized cover media in `pages-assets`, not large files in client/public.

## Build and deployment

Manus static output is `dist/public` from `pnpm build`. The managed build declaration installs pinned dependencies before building. GitHub Pages uses main/docs in DrVicki/dr-vickis-tech-talk. `pnpm pages:build` generates downloads, builds with the repository base and local media mode, then creates physical direct-route entries. `pnpm pages:check` validates required files, runtime feature markers, RSS and local media.

The canonical project repository is Manus origin/main. Each checkpoint push is followed by the connected legacy GitHub mirror push using runtime-provided mirror variables. No Git reinitialization, resets, force pushes, framework replacement, or database changes are needed.
