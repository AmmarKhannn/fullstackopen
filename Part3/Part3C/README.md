# Part 3C — Saving data to MongoDB (3.12–3.18)

The app runs immediately in local JSON mode. To use MongoDB Atlas, copy `.env.example` to `.env`, paste your Atlas URI into `MONGODB_URI`, then restart. The Mongoose model maps `_id` to `id`. CRUD endpoints, database-backed info and single-person routes, and centralized error handling are included.

**Atlas setup:** create a free cluster, database user, and network access rule in MongoDB Atlas; copy the Node.js driver URI; replace USERNAME/PASSWORD/cluster placeholders in `.env`. Never commit `.env`.

**CLI exercise adaptation:** run `node mongo.js` to list entries, or `node mongo.js "Anna" "040-1234556"` to add one. Unlike the older course example, credentials are read securely from `.env` rather than passed as a visible command-line password.
