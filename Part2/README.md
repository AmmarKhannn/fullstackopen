# Full Stack Open — Part 2 Projects

This ZIP contains two independent Vite + React projects:

- `courseinfo`: exercises 2.1–2.5 (Course information)
- `phonebook`: exercises 2.6 onward, with a working JSON server backend, create/update/delete, filtering, notifications, and styling.

## Requirements
- Node.js (LTS recommended)
- npm
- VS Code (recommended)

Do not copy `node_modules` into GitHub. It is generated locally by `npm install`.

## Run Courseinfo (Exercises 2.1–2.5)

Open Command Prompt in this extracted folder and run:

```bat
cd courseinfo
npm install
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Run Phonebook (Exercises 2.6 onward)

Phonebook needs two terminals.

**Terminal 1 — start the backend:**

```bat
cd phonebook
npm install
npm run server
```

The JSON server runs at `http://localhost:3001`.

**Terminal 2 — start React:**

```bat
cd phonebook
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

Keep both terminals running while using Phonebook.

## Phonebook features included
- Add a person with a name and phone number
- Prevent duplicate names (case-insensitive)
- Filter people by name
- Update an existing person's number
- Delete a person (with confirmation)
- Load and save data using Axios + JSON Server
- Success and error notifications
- Responsive CSS styling

## Notes
- `phonebook/db.json` contains sample data. JSON Server writes changes to this file.
- If port 3001 is already in use, stop the other process or change the server port in `package.json`.
- If dependencies fail to install, use a current Node.js LTS version and run `npm install` again.
