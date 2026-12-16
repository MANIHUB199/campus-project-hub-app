# Campus Project Hub

React and Vite portal for choosing a student project, saving evidence and completing milestones. The catalog contains 325 project ideas across 13 categories.

## Run locally

Use Node.js 24 and npm. Open the repository root in Codex and run these commands in its terminal.

```sh
npm ci
npm run dev
```

Open [Dashboard](http://127.0.0.1:5173/) or [Explore](http://127.0.0.1:5173/#/explore). No environment variables, database or account setup is needed.

## Check and ship

- `npm run validate` checks the seed data and all 975 milestones.
- `npm test` runs Playwright in isolated Chrome sessions. Install Google Chrome and leave the dev server running in a separate terminal.
- `npm run build` validates the catalog and produces the static site in `dist/`. Run `npm run preview` to inspect it locally.
- Vercel settings use Vite, the repository root, `npm ci`, `npm run build` and `dist`. Routes use URL hashes, so a project link can be refreshed without a server rewrite.

## Continue development

Start with `main.jsx` for routing and storage, `dashboard.jsx` for the landing page, `picker.jsx` for Explore, `discovery.jsx` for catalog and preview, `editor.jsx` for submissions and `workspace.jsx` for tasks. Test a change by opening Explore, choosing AI/ML, previewing an idea, going Back, starting it and saving proof. Refresh to confirm progress.

Keep IDs in `ideas/` and the legacy task order in `projects.js` stable. Progress, profile and bookmarks use `campus-project-hub.v1`. Device-only submissions use `campus-project-hub.submissions.v1`. Both are browser localStorage keys tied to the exact origin and browser profile. A deployed URL does not carry over localhost data. Never commit real submissions, proof links or browser exports.
