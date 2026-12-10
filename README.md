# Devora Frontend Prototype

A beginner-friendly, multi-page frontend prototype built with plain HTML5, CSS3 and Vanilla JavaScript.

## Run the website
1. Extract the ZIP file.
2. Open the `Devora-Frontend` folder in Visual Studio Code.
3. Install/use the VS Code **Live Server** extension if you do not already have it.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The 1.9-second Devora logo intro will appear, then the dashboard opens.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## Pages
- `index.html` — animated logo intro
- `pages/dashboard.html` — main dashboard
- `pages/login.html` / `pages/signup.html` — demo account screens
- `pages/history.html` — saved project history, search, status filter, sort and delete
- `pages/new-project.html` — requirement form
- `pages/project.html` — individual project workspace, simulated agent workflow and output sections
- `pages/about.html`, `pages/terms.html`, `pages/privacy.html` — separate footer pages

## Important prototype limitations
- This is a frontend-only demonstration. Login/signup is not secure authentication.
- Projects and demo profile are saved in browser localStorage on the current browser/device.
- The assistant uses predefined demo replies.
- Planner, Designer, Coder, Tester and Debugger progress/output are simulated in the browser. No real AI API, backend, database, source-code generation, or code execution is connected.
- Terms and Privacy pages are starter prototype text, not legal advice or production-ready legal documents.

## Beginner-friendly structure
- `pages/` contains the individual HTML pages.
- `assets/css/style.css` contains shared styling and responsive layouts.
- `assets/js/app.js` contains common navigation, local storage, page interactions and the simulated workflow.
