# DEVORA Frontend Prototype

DEVORA is a frontend-only prototype for an "Autonomous Software Development Platform" concept. It presents a premium Command Studio style workspace where users can explore a simulated multi-agent software workflow (planning to debugging) using plain HTML, CSS, and Vanilla JavaScript.

## How to run

1. Open the `Devora-Frontend` folder in Visual Studio Code.
2. Use the VS Code **Live Server** extension (recommended).
3. Right-click `index.html` and choose **Open with Live Server**.
4. The landing page will open in your browser.

You can also open `index.html` directly in a browser, but Live Server is recommended for consistent local navigation.

## Pages

- `index.html` - Landing page introducing DEVORA, platform highlights, and a simulated "How DEVORA Works" workflow demo with calls to action.
- `pages/login.html` - Demo login screen (local browser demo only).
- `pages/signup.html` - Demo registration screen (local browser demo only).
- `pages/dashboard.html` - Workspace overview with project stats, recent projects, and simulated AI agent status.
- `pages/new-project.html` - New requirement form to create a project or save a draft (name, requirement, type, technology, notes).
- `pages/project.html` - Project workspace showing project details, simulated workflow progress, generated preview outputs, activity log, and project actions (restart, rename, delete).
- `pages/history.html` - Project history with search, status filter, sorting, reset, and project open/delete actions.
- `pages/about.html` - About DEVORA, platform purpose, workflow overview, and the five simulated agent roles.
- `pages/privacy.html` - Prototype privacy policy (demo/local-storage context).
- `pages/terms.html` - Prototype terms and conditions (demo context).

## Simulated workflow

DEVORA demonstrates a 5-stage workflow:

1. **Planning** (Planner)
2. **Design** (Designer)
3. **Coding** (Coder)
4. **Testing** (Tester)
5. **Debugging** (Debugger)

The workflow, agent activity, progress updates, and outputs are **simulated in the browser** for demonstration. No real AI agents run, no real source code is generated/executed, and no backend processing is performed.

## LocalStorage behavior

This prototype stores demo data locally in your browser using `localStorage` (on the current browser/device only):

- `devora_theme_v1` - Theme preference (`light` or `dark`).
- `devora_projects_v1` - Saved project data (including drafts, status/progress, simulated outputs, and activity log).
- `devora_profile_v1` - Demo profile info (name and email).
- `devora_session_v1` - Demo session flag.

Notes:
- Login/signup is a frontend demo flow only (not secure authentication). The password is not used as real account verification.
- "Log out" clears the demo session key but keeps saved projects and demo profile data.
- The login page includes a "Clear demo profile" option (when a demo profile exists) that removes the demo profile/session but preserves saved projects.
- You can remove all saved demo data by clearing this site's browser data/localStorage.

## Frontend-only limitations

- No backend, database, or real API integration.
- No real authentication or account security.
- No real AI/LLM integration and no real multi-agent execution.
- Project outputs and workflow progress are simulated previews.
- Data is stored only in local browser storage and is not synced across devices.
- Terms and Privacy pages are prototype/demo text and are not production legal documents.

## Project structure

- `index.html` - Landing page
- `pages/` - App and content pages
- `assets/css/style.css` - Shared styles
- `assets/js/app.js` - Shared JavaScript (theme, navigation, localStorage, forms, simulated workflow, UI interactions)
