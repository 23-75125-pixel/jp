# Personal Portfolio

An editorial-style, responsive portfolio built with React, TypeScript, and Vite. The implementation intentionally uses native CSS motion and browser APIs rather than adding a component or animation framework.

## Requirements

- Node.js 24 (the project was initialized and verified with Node.js 24.22.3)
- npm 12 (verified with npm 12.2.3)

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
  App.tsx       Page composition, project data, navigation and dialog behavior
  App.css       Layout, responsive breakpoints, motion and component styling
  index.css     Global reset, design tokens, typography and reduced-motion rules
  main.tsx      React application entry point
public/
  favicon.svg
```

## Before publishing

Update the clearly marked placeholders in `src/App.tsx` and `index.html`:

- Replace `[YOUR NAME]` and `[Your Name]` with the approved display name.
- Replace `YOUR_EMAIL@example.com` with a real contact address.
- Replace generic social destinations with the owner's profile URLs, or remove links that are not used.
- Verify project descriptions, technology stacks, screenshots, repository links, live URLs, dates, and outcomes. The current project images are illustrative remote previews, not evidence of a deployed project.
- Add confirmed education and experience entries where appropriate.
- Replace remote Unsplash preview images with optimized, locally managed project assets before production if reliable offline rendering is required.

## Contact form and backend

There is no backend or email delivery integration in this repository. The contact action is a `mailto:` link, not a server-backed form. Do not represent it as a validated or delivered contact form. A production form should be connected to a trusted API or form provider with server-side validation, abuse protection, and appropriate privacy handling.

## Accessibility and motion

- Semantic landmarks, a skip link, keyboard-visible focus styles, and accessible labels are included.
- Project details use a keyboard-dismissible dialog and lock background scrolling while open.
- Reveal transitions respect `prefers-reduced-motion`.
- Navigation and layout adapt to mobile, tablet, and desktop widths.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to a static hosting provider. Configure the host to serve `index.html` for the application route. Add a custom domain and production metadata before launch.