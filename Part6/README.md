# Full Stack Open — Part 6: State Management

This workspace contains the three runnable applications required by the uploaded Part 6 material:
- `unicafe` — Zustand state management (Exercise 1)
- `anecdotes` — Zustand, filtering, Fetch API, JSON Server and notifications (Exercises 3–18)
- `query-anecdotes` — TanStack Query, Context API, notifications and error handling (Exercises 19–27)

The matching test projects are in `unicafe-tests`, `anecdotes-tests`, and `query-anecdote-tests`.
The `.github/workflows` directory contains CI workflows.

## Requirements
- Node.js 20 LTS or newer
- npm
- For browser tests: `npx playwright install chromium`

## Run each app
Open a terminal in the relevant project directory, then run `npm install`.

### Unicafe
```bash
cd unicafe
npm run dev
```

### Zustand Anecdotes
Terminal 1:
```bash
cd anecdotes
npm install
npm run server
```
Terminal 2:
```bash
cd anecdotes
npm run dev
```
The Vite app uses `http://localhost:5173`; JSON Server uses `http://localhost:3001`.

### TanStack Query Anecdotes
Terminal 1:
```bash
cd query-anecdotes
npm install
npm run server
```
Terminal 2:
```bash
cd query-anecdotes
npm run dev
```
The Vite app uses `http://localhost:5174`; the exercise-specific JSON Server uses `http://localhost:3002`.

## Run browser tests
Install dependencies inside each test folder, install Chromium, and run its test script:
```bash
cd unicafe-tests
npm install
npx playwright install chromium
npm test
```
Repeat for `anecdotes-tests` and `query-anecdote-tests` (see each folder's README).

## Submission notes
1. Create your own GitHub repository.
2. Copy the contents of this workspace to the repository root.
3. Push to the `main` branch.
4. If the repository is private, add `mattiluukkainen` as a collaborator as required by the course.
5. Run the workflows and resolve any failures before submitting the repository URL in Exercise 28.

The applications implement the final cumulative functionality described in the chapter exercises; they do not create a separate snapshot for every intermediate exercise step.

## Exercise coverage map
- Exercises 0–2: course introduction, Zustand Unicafe implementation, and browser test project.
- Exercises 3–7: Zustand Anecdotes voting, adding, component separation, vote sorting, and filtering.
- Exercises 8–10: Fetch API initialization, backend creation, and backend vote updates.
- Exercises 11–13: five-second notifications, deleting zero-vote anecdotes, and browser test checks.
- Exercises 14–18: store behavior is implemented with testable state/actions; see the testing notes below.
- Exercises 19–23: TanStack Query fetching, create/vote mutations, custom query hooks, loading/error UI, and test project.
- Exercises 24–27: Context API notification provider, five-second notifications, mutation error notifications, and `useNotify`.
- Exercise 28: publish this workspace to your own GitHub repository and submit its URL.

## Important testing distinction
The uploaded material points to the official `fullstack-hy2020/fs-statemanagement` repository for its starter files and official Playwright checks. This environment could not retrieve GitHub over the network, so this ZIP includes a clean implementation with its own runnable browser smoke tests and CI build workflows, rather than claiming to contain the unmodified official test files. If your course grader expects the exact official test fixtures, copy those fixtures from the course repository into the matching `*-tests` folders before submission.
