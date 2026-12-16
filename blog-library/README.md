# BlogShelf — Blog + Library

React (Vite) frontend with a mock backend (default) and an optional real Node.js + Express + MongoDB backend. Vercel-ready.

## Mock mode (default)
The client runs on a mock backend (`client/src/mock/data.js` + `mockApi.js`), so no MongoDB or server is needed.
Likes, comments, replies, registration, borrowing and all admin actions work, but **everything resets to the seed data on page reload**.

| Role | Email | Password |
|---|---|---|
| User | ali@blog.com, sara@blog.com, hamza@blog.com, ayesha@blog.com | User@123 |
| User (blocked) | bilal@blog.com | User@123 |
| Admin | admin1@blog.com, admin2@blog.com | Admin@123 |

A newly registered user can log in with the same credentials until the page is reloaded.
To use the real backend instead, set `VITE_USE_MOCK=false` in `client/.env` and follow the MongoDB steps below.

## Features
- Register / login, user dashboard
- Blog: cards with image, title and paragraph; write posts with an optional image upload; like, comment, nested replies; "My blogs" filter to see and delete only your own posts
- Library: book cards with cover image, title, author and description; read a book in a reader window; borrow (14 days) and return
- Admin (navbar "Admin Login"): block/delete users, add/edit/delete books (cover image + readable text), delete comments and posts, send notifications shown on every user's dashboard

## Run locally
```bash
npm install --prefix client
npm run dev --prefix client      # http://localhost:5173
```

## Deploy to Vercel
1. Push the project to GitHub.
2. vercel.com -> Add New -> Project -> import the repo (Framework: Other, Root Directory: `./`).
3. Deploy. Mock mode needs no environment variables.

Or with the CLI: `npm i -g vercel && vercel --prod`

## Real backend (optional)
1. Create a free MongoDB Atlas cluster, add a database user, allow `0.0.0.0/0` under Network Access.
2. Copy `.env.example` to `.env` and set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. `npm install`, then `npm run dev` (API on :5000, client on :5173) with `VITE_USE_MOCK=false` in `client/.env`.
4. On Vercel, add the same four environment variables and set `VITE_USE_MOCK=false`.
