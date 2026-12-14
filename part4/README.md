# Full Stack Open – Part 4: Blog List (a, b, c, d)

A complete Part 4 backend project covering the modular Express structure, helper functions and unit tests, blog API tests, user administration, blog-user relationships, and JWT token authentication.

## Included sections and exercises

- **4a – Structure and testing basics:** controllers, models, utils, config, logger, middleware, `node:test`, reverse/average helper tests, and list helper exercises 4.3–4.7.
- **4.1–4.2 – Blog List:** npm project, MongoDB/Mongoose model, GET and POST routes, and modular refactor.
- **4b – Testing the backend:** Supertest API tests for listing, creating, deleting and updating blogs, validation, default likes, and authentication requirements.
- **4c – User administration:** user model, user creation, password hashing with bcrypt, users endpoint, and blog/user references with populated responses.
- **4d – Token authentication:** login endpoint, JWT generation/verification, token middleware, associating new blogs with the logged-in user, and creator-only deletion.

## Requirements

- Node.js 20 or newer (Node 22 recommended)
- MongoDB Atlas account or local MongoDB server
- VS Code (recommended)

## Setup on Windows

1. Extract the ZIP.
2. Open the extracted `part4-bloglist` folder in VS Code.
3. Open Terminal in VS Code and run:

```bash
npm install
```

4. Copy `.env.example` to a new file named `.env`.
5. Edit `.env` and set your MongoDB connection strings and a private JWT secret:

```env
PORT=3003
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/bloglist?retryWrites=true&w=majority
TEST_MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/bloglist-test?retryWrites=true&w=majority
SECRET=use-a-long-random-secret-here
```

Replace the sample username, password and cluster host with your own MongoDB Atlas details. Do not share your `.env` file or upload it to GitHub.

6. Start the server:

```bash
npm run dev
```

Expected message: `Connected to MongoDB` and `Server running on port 3003`.

## API endpoints

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| GET | `/api/blogs` | List all blogs | No |
| POST | `/api/blogs` | Create a blog | Bearer token |
| PUT | `/api/blogs/:id` | Update blog likes | No |
| DELETE | `/api/blogs/:id` | Delete own blog | Bearer token |
| GET | `/api/users` | List users and their blogs | No |
| POST | `/api/users` | Create user | No |
| POST | `/api/login` | Login and receive JWT | No |

### Example requests

Create a user:

```http
POST http://localhost:3003/api/users
Content-Type: application/json

{
  "username": "sikandar",
  "name": "Sikandar Ali",
  "password": "mypassword123"
}
```

Login:

```http
POST http://localhost:3003/api/login
Content-Type: application/json

{
  "username": "sikandar",
  "password": "mypassword123"
}
```

Create a blog using the token returned by login:

```http
POST http://localhost:3003/api/blogs
Authorization: Bearer PASTE_TOKEN_HERE
Content-Type: application/json

{
  "title": "Full Stack Open",
  "author": "University of Helsinki",
  "url": "https://fullstackopen.com/",
  "likes": 5
}
```

## Run tests

Set `TEST_MONGODB_URI` in `.env` to a separate test database. Then run:

```bash
npm test
```

The tests use the database selected by `NODE_ENV=test`. **Important:** the API test suite clears the test database collections before each test. Never point `TEST_MONGODB_URI` to your production or normal development database.

Run only helper-function tests without MongoDB:

```bash
node --test tests/for_testing.test.js tests/list_helper.test.js
```

Run lint:

```bash
npm run lint
```

## Important notes

- This is the **Part 4 backend**. The React frontend is not included; Part 5 works with this backend.
- The test suite requires a working test MongoDB connection. The helper tests can run independently.
- Passwords are stored as bcrypt hashes, never as plain text.
- JWTs expire after one hour.
- The project uses CommonJS (`require` / `module.exports`) to match the course material.
