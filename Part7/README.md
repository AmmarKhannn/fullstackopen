# Full Stack Open — Part 7 (Extension)

This workspace follows the Part 7 submission layout: `routed-anecdotes`, `routed-anecdotes-tests`, `bloglist`, and `bloglist-tests`. The selected Bloglist state-management track for exercises 12–15 is **Zustand**, as allowed by the course instructions.

## Requirements
- Node.js 20.19+ (or 22.12+)
- npm

## 1) Routed anecdotes (Exercises 1–7)
```bash
cd routed-anecdotes
npm install
```
Terminal A: `npm run server` (JSON Server on port 3001)
Terminal B: `npm run dev` (Vite on port 5173)

## 2) Bloglist (Exercises 8–22)
```bash
cd bloglist
npm install
npm run install:all
npm run dev
```
The single `npm run dev` command starts Express API (port 3001) and Vite (port 5173). Open http://localhost:5173. Demo users are seeded on first run:
- `moiz` / `password123`
- `admin` / `password123`

For production build and serving:
```bash
npm run build
npm start
```
Open http://localhost:3001.

## Tests
The `*-tests` directories contain Playwright smoke tests for core workflows. Install browser once with `npx playwright install chromium`, then run `npm test` inside each tests directory. These are supplemental tests, **not the official University of Helsinki test suite**.

## Important course submission notes
- The uploaded Part 7 material says to copy the original `fullstack-hy2020/fs-extension` repository contents and preserve its exact directory structure. I could not retrieve that GitHub repository in this environment, so this ZIP supplies the required named project directories and working implementations, but it does not contain the upstream starter repository's exact test fixtures/configuration.
- Before submitting, compare this workspace against the current official `fs-extension` repository and add any upstream files your course environment expects. Run the official tests; do not assume the included smoke tests guarantee course acceptance.
- Exercise 0 (warmup) and the final GitHub-repository answer are completed on the course website, not in source code. Lock chapters only after all course exercises are submitted.
- The source material explicitly advises using AI as an explainer/debugging partner and understanding and verifying your own solutions. Review the code before submitting.

## Exercise map
- 1–3: `routed-anecdotes/src/hooks/index.js` (`useField`, reset, safe spread props)
- 4–6: `routed-anecdotes/src/hooks/index.js` (`useAnecdotes`, create/delete, shared hook state)
- 7: `routed-anecdotes-tests`
- 8–15 and 17–22: `bloglist` (single-repository full-stack app, ErrorBoundary, not-found route, Prettier, Zustand stores, auth, likes/deletes, users, user details, comments, styling)
- The course material skips exercise number 16 in its displayed numbering; no separate exercise 16 instructions were present in the uploaded file.
