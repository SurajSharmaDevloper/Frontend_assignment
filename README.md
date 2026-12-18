# Wyrd Workspace

A responsive production management workspace for client projects, work tracking, administration, and hiring.

## Technology

- **React 19** for the user interface
- **TypeScript 6** for typed components and application data
- **Vite 8** for local development and production builds
- **React Router 7** for client-side navigation
- **Phosphor Icons** for interface icons
- **CSS** for layout, responsive breakpoints, themes, and component styling
- **JSON** files for the sample client, team, and work item data
- **ESLint** for code quality checks

## Getting started

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

## Deploying

The project includes platform configuration for Vercel and Netlify. Both use `npm run build` and publish the generated `dist/` directory. SPA fallback rules are included so refreshing a nested route such as `/work` or `/admin` serves the app instead of returning a 404.

- **Vercel:** Import the repository and use the project root (the folder containing `package.json`). Vercel reads `vercel.json` automatically.
- **Netlify:** Import the repository with the same project root. Netlify reads `netlify.toml` automatically.

Vite 8 requires Node `^20.19.0` or `>=22.12.0`; this range is declared in `package.json` for the build environment.

## Application routes

| Route | Screen |
| --- | --- |
| `/work` | All work items and attention summaries |
| `/shoots` | Shoot preparation work |
| `/post` | Post-production work |
| `/deliveries` | Delivery work |
| `/clients/:clientId` | Client brands, summary, filters, and work |
| `/admin` | Team workload, client directory, and production status |
| `/hiring` | Open roles and candidate pipeline |

The root route redirects to `/work`.

## Project structure

```text
src/
├── components/
│   ├── common/       # Reusable cards, headings, controls, and theme toggle
│   ├── layouts/      # Dashboard shell and sidebar navigation
│   └── work/         # Work filters, alerts, and table
├── context/          # Shared work data and theme state
├── data/             # Sample JSON datasets
├── hooks/            # Reusable React hooks
├── pages/            # Production, client, admin, and hiring screens
├── styles/           # Shared design tokens and theme variables
├── types/            # Shared TypeScript data types
└── utils/            # Date, filtering, and work data helpers
```

Shared UI belongs in `src/components/common` or a feature folder under `src/components`. Route-level screens and their page-specific styles belong in `src/pages`.

## Responsive layout and themes

The dashboard uses a fixed sidebar on larger screens and a slide-out navigation drawer on small screens. Page layouts adapt their grids and forms at tablet and mobile breakpoints. Work and candidate tables keep their columns readable with horizontal scrolling on narrow screens.

Light and dark appearance is managed by the shared theme context and can be changed from the sidebar. Shared colors and surface tokens are defined in `src/styles/variables.css`.

Sample records live in `src/data/work-items.json` and `src/data/people-and-clients.json`.

See [SUBMISSION-NOTE.md](./SUBMISSION-NOTE.md) for the All Work design rationale and AI usage note.
