# Part 3B — Deploying app to internet (3.9–3.11)

This folder includes a working phonebook frontend served by Express from `public/`, plus a JSON-file data store so it runs locally without a cloud account. Run `npm install`, `npm run dev`, then open http://localhost:3001. For deployment, push this folder as a GitHub repository and create a Render Web Service with Root Directory `Part3B`, Build Command `npm install`, Start Command `npm start`. Render/Fly deployment is an external account action and is not performed automatically. `PORT` is read from the environment.
