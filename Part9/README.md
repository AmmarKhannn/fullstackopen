# Full Stack Open — Part 9: TypeScript

This workspace follows the uploaded Part 9 course material and keeps the exercise projects in their own directories.

## Projects

| Directory | Exercises | What is implemented |
|---|---:|---|
| `healthapp` | 1–7 | BMI calculator, exercise calculator, CLI validation, Express endpoints, TypeScript and ESLint |
| `healthapp-tests` | 8 | Playwright API/UI smoke tests for the health app |
| `patientor/backend` | 9–16 | Typed Express API, patients, diagnoses, Zod validation, entries |
| `patientor/frontend` | 10, 12–15, 23–33 | React + TypeScript Patientor UI, patient details, diagnosis descriptions, all entry types and forms |
| `patientor-api-tests` | 16 | API integration tests |
| `course` | 17–18 | Typed course parts, discriminated unions and exhaustive rendering |
| `flightdiaries/backend` | 19–22 prerequisite | Typed diary API, validation, service and sample entries |
| `flightdiaries/frontend` | 19–22 | React + TypeScript diary UI, create form, error feedback, radio inputs |
| `.github/workflows` | 8, 16, 33 | CI workflows for the three test suites |

## Requirements

- Node.js 22.6+ (Node 24 LTS recommended; native TypeScript type stripping is used)
- npm
- Internet connection for the first `npm install`

## Start each project

### 1. Health app (Exercises 1–8)

Terminal 1:
```bash
cd healthapp
npm install
npm run dev
```
API: `http://localhost:3000`

Try:
- `http://localhost:3000/ping`
- `http://localhost:3000/bmi?height=180&weight=72`

Terminal 2, optional:
```bash
cd healthapp-tests
npm install
npx playwright install
npm test
```

CLI calculators:
```bash
cd healthapp
npm run calculateBmi
npm run calculateBmi -- 180 91
npm run calculateExercises
npm run calculateExercises -- 2 1 0 2 4.5 0 3 1 0 4
```

### 2. Patientor (Exercises 9–16 and 23–33)

Terminal 1:
```bash
cd patientor/backend
npm install
npm run dev
```
API: `http://localhost:3001`

Terminal 2:
```bash
cd patientor/frontend
npm install
npm run dev
```
UI: `http://localhost:5173`

Terminal 3, optional API tests:
```bash
cd patientor-api-tests
npm install
npm test
```

Terminal 4, optional end-to-end tests:
```bash
cd patientor-tests
npm install
npx playwright install
npm test
```

The backend uses in-memory seed data. Restarting the backend resets changes, as described in the course material.

### 3. Course typing exercise (Exercises 17–18)

```bash
cd course
npm install
npm run dev
```
UI: `http://localhost:5174`

### 4. Flight diaries (Exercises 19–22)

Terminal 1:
```bash
cd flightdiaries/backend
npm install
npm run dev
```
API: `http://localhost:3000`

Terminal 2:
```bash
cd flightdiaries/frontend
npm install
npm run dev
```
UI: `http://localhost:5175`

## Important course-submission notes

1. The uploaded course instructions explicitly require copying the official repository `https://github.com/fullstack-hy2020/fs-typescript` into the root of one GitHub submission repository, preserving its directory structure. This ZIP recreates the projects and course exercise work in the required project areas, but it is not a byte-for-byte copy of the official starter repository.
2. The official GitHub repository could not be downloaded in this environment because network DNS access to `github.com` was unavailable. Consequently, the upstream course Playwright tests and exact original starter assets could not be included or run. The included tests are additional smoke tests, not a claim of passing the official grader.
3. Before submitting for course credit, compare this workspace with the official repository, restore any original starter/test assets that are missing, run all official tests, and push the complete structure to your own GitHub repository. For a private repository, add `mattiluukkainen` as a collaborator as the course page instructs.
4. Exercise 34 is intentionally a GitHub-repository submission step; enter your own repository URL on the course website. Do not submit this ZIP link as your GitHub repository.
5. Read `COURSE_CHAPTERS.md` for the chapter-by-chapter checklist.

## AI / learning note

The course page recommends attempting the exercises yourself first and using AI for explanation, debugging and review. Use the code as a study reference: trace the types, validation paths and API calls before submitting.
