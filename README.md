# Div Platform v2 (front-end prototype)

Front-end prototype of "Div", a marketplace that connects businesses with human developers. There is no backend: developer profiles, ratings and prices are sample data.

Live demo: https://abdullaalwahap-boop.github.io/Div-Platform-v2/

## Changes from v1
- Space Grotesk and Space Mono fonts are loaded; zoom on phones is allowed.
- Real page description and share (Open Graph) text; the Replit placeholder is gone.
- Home sector cards now filter the Developers page (?tab=...). Developers has result count and sorting.
- "Inspect Source" on Home opens that template's source dialog.
- Template cards have small wireframe previews; the code viewer no longer uses innerHTML.
- About page: unsourced claims (polar bears, hardware production figures) removed and rewritten as clearly labeled opinion.
- Sample data is labeled as demo. Login form says it is demo only.
- Privacy and Terms pages (prototype placeholders), (c) sign in footer.
- Accessibility: skip link, aria labels, reduced-motion support. Performance: route code splitting, lighter blur on mobile.

## Run
```
pnpm install
cd artifacts/div-platform
PORT=3000 BASE_PATH=/ pnpm run dev
```
Build: `PORT=3000 BASE_PATH=/Div-Platform-v2/ pnpm run build` (output in `artifacts/div-platform/dist/public`).
