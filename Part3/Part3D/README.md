# Part 3D — Validation and ESLint (3.19–3.22)

Final complete phonebook version. Runs with persistent local JSON storage by default, so no database setup is required to try it. Add `MONGODB_URI` in `.env` to switch to MongoDB Atlas.

- Required name and number; name minimum 3 characters; unique names.
- Phone number minimum 8 characters and pattern `2–3 digits-digits`.
- POST, GET all, GET one, DELETE, PUT; info route; static frontend.
- Centralized error middleware, Morgan request logging, ESLint configuration.

Run `npm install`, `npm run dev`, then open http://localhost:3001. Run `npm run lint` to lint.
