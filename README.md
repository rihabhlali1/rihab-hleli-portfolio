# Rihab Hleli · Professional portfolio

A responsive, original portfolio built with semantic HTML5, modern CSS (Grid, Flexbox, custom properties, media queries), TypeScript, and Node.js ES modules. No runtime dependencies, CDNs, tracking or external scripts.

## Open the website
After running the build, the ready-to-use site lives in `dist/`. Double-click `dist/index.html` to view the content; for full module interactivity run a local server:

1. Extract this ZIP.
2. Install Node.js 24+ if needed.
3. Open the project folder in VS Code, then open its terminal.
4. Run `npm run build`, then `npm start` and visit http://localhost:4173.
5. To rebuild after editing TypeScript, run `npm run build`. Run `npm test` for structural tests.

The website can be deployed to any static web host using the `dist/` directory.

## Source layout
- `app.ts` — typed project case studies, filters, accessible modal, theme persistence, mobile menu and clipboard interaction.
- `index.html` — content, markup and structure.
- `styles.css` — visual system and responsive styling.
- `portrait.webp` — original supplied portrait, fitted using CSS.
- `dist/app.js` — generated browser JS.
- `build.mjs`, `server.mjs`, `test.mjs` — build, local server and checks.

## Review before public publication
This version uses information in Rihab's existing CVs, including professional email and LinkedIn. Please verify all facts and confirm the public contact information. The street address and phone number were intentionally omitted. Project visuals are illustrative, not actual screenshots; private course and research code is not disclosed. Add verified GitHub links, publications, actual screenshots, and a current public résumé if desired. No fabricated performance statistics were included.

## Design inspiration
Common principles of contemporary developer portfolios: clear narrative, accessible navigation, a strong personal introduction, focused typography, technical project case studies, and responsive cards. The design and implementation are original.

## Public GitHub deployment

- Website: https://rihabhlali1.github.io/rihab-hleli-portfolio/
- Repository: https://github.com/rihabhlali1/rihab-hleli-portfolio

GitHub Actions builds and tests each change. Only the default `main` branch is eligible for deployment. The deployment job receives only the Pages and identity-token permissions needed to publish. All external Actions are pinned to full commit SHAs and monitored through Dependabot.

Personal content and imagery are not offered under an open-source license; please do not reuse the portrait or personal content without permission. No private research code or university assignment repository is included.
