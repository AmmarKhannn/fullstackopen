# Full Stack Open — Part 3 Complete Project

Organized as requested: `Part3/Part3A`, `Part3B`, `Part3C`, `Part3D`.

## Quick start (Windows)

1. Install Node.js 22 or newer (check with `node -v`).
2. Open this `Part3` folder in VS Code.
3. Double-click `START_PART3D.bat` **or** open a terminal here and run:

```bat
cd Part3D
npm install
npm run dev
```

4. Open http://localhost:3001

The final Part3D app works immediately using a persistent local JSON file. It does not require MongoDB credentials. To practice the MongoDB exercises, copy `Part3D/.env.example` to `Part3D/.env`, add your MongoDB Atlas URI, and restart. Never share or commit `.env`.

## Folder guide

- **Part3A** — Exercises 3.1–3.8: Express API, info route, CRUD create/delete/read, validation, Morgan logging.
- **Part3B** — Exercises 3.9–3.11: Phonebook frontend served by Express, persistent JSON data, deployment-ready `PORT` handling.
- **Part3C** — Exercises 3.12–3.18: Mongoose model, MongoDB Atlas support, CLI utility, database CRUD and centralized error handling. Local JSON fallback allows immediate run.
- **Part3D** — Exercises 3.19–3.22: final validation, PUT updates, error middleware, ESLint rules and complete phonebook UI.

Each folder is an independent Node project. Run `npm install` inside the folder you want to use. Do not copy `node_modules` between folders.

## API endpoints (Part3D)

- `GET /api/persons`
- `GET /api/persons/:id`
- `POST /api/persons` JSON `{ "name": "Grace Hopper", "number": "030-1234567" }`
- `PUT /api/persons/:id` JSON `{ "name": "Grace Hopper", "number": "030-1234567" }`
- `DELETE /api/persons/:id`
- `GET /info`

## Important notes

- MongoDB Atlas and Render/Fly deployment require your own accounts and credentials; no secrets are included.
- In Part3D, local JSON mode is the default for a no-setup run. Set `MONGODB_URI` to enable MongoDB mode.
- The course's 3.12 sample passes a password on the command line. This project uses an environment variable instead, which avoids exposing the database password in shell history/process lists.
- `npm install` needs an internet connection the first time to download packages.

Course: https://fullstackopen.com/en/part3
