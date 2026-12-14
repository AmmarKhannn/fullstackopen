# Part 9 — Chapter and exercise map

This guide summarizes the six chapters in the uploaded course material and maps the included code to the exercises.

## Chapter 1 — Getting started
- Part overview, prerequisites, submission repository, chapter locking and course-credit instructions.
- Exercise 0: warm-up / course instructions.
- Submission uses one GitHub repository. The course asks students to preserve the official `fs-typescript` repository structure.

## Chapter 2 — Background and introduction
- TypeScript is a typed superset of JavaScript that is transpiled to JavaScript.
- Main concepts: type annotations, keywords, structural typing, inference and type erasure.
- Benefits: compile-time checks, editor support, documentation and refactoring assistance.
- Limits: types do not validate external input at runtime; external libraries can have missing or inaccurate typings.

## Chapter 3 — First steps with TypeScript
- TypeScript setup, `tsconfig`, ESM imports, primitive and union types, interfaces, return types, `unknown`, type narrowing, CLI argument parsing and `@types` packages.
- Exercises 1–8:
  - 1 BMI calculator.
  - 2 Exercise calculator and result interface.
  - 3 CLI arguments and validation.
  - 4 Express `/hello` endpoint.
  - 5 BMI HTTP endpoint and validation.
  - 6 ESLint configuration and fixes.
  - 7 POST `/exercises` with input validation.
  - 8 healthapp tests / CI workflow.

## Chapter 4 — Typing an Express app
- Flight diary API, typed data, `Pick`/`Omit`, typed request/response, optional results, type guards, `as const` values, Zod schemas and validation middleware.
- Exercises 9–16:
  - 9 Patientor backend setup and `/api/ping`.
  - 10 connect the Patientor frontend to the ping endpoint.
  - 11 diagnoses endpoint.
  - 12 patient list without SSN.
  - 13 create patients.
  - 14 safe parsing and Gender const-object type.
  - 15 Zod validation for patient creation.
  - 16 API tests / CI workflow.

## Chapter 5 — React with types
- Vite React TypeScript setup, component props, discriminated unions, exhaustive checking, typed state, events and Axios service typing.
- Exercises 17–18:
  - 17 Course app with Header, Content and Total.
  - 18 shared base interfaces, discriminated course-part union, `special` part and exhaustive switch rendering.
- Exercises 19–22 apply the same React + TypeScript patterns to Flight Diaries:
  - 19 fetch and render diary entries.
  - 20 create diary entries.
  - 21 show backend error reasons.
  - 22 use date input and radio buttons for weather / visibility.

## Chapter 6 — Grande finale: Patientor
- Work in an existing codebase, inspect README/types/tests, extend the patient data model and implement the complete patient-entry workflow.
- Exercises 23–34:
  - 23 patient detail endpoint and empty entries.
  - 24 patient detail page.
  - 25 Hospital and OccupationalHealthcare entry types.
  - 26 list entry date, description and diagnosis codes.
  - 27 fetch diagnoses and show descriptions.
  - 28 render type-specific details with exhaustive checking.
  - 29 backend endpoint to add all entry types.
  - 30 frontend form for one entry type.
  - 31 forms for all entry types.
  - 32 improved date, health-rating and diagnosis-code inputs.
  - 33 Patientor E2E tests / CI workflow.
  - 34 submit your GitHub repository URL.

## Local run ports
- Health app: 3000
- Patientor backend: 3001
- Flight diaries backend: 3002
- Course frontend: 5174
- Flight diaries frontend: 5175
- Patientor frontend: 5173
