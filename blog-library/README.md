# BlogShelf — Blog + Library (MERN)

Node.js + Express + MongoDB (Mongoose) backend, React (Vite) frontend, Vercel-ready.

## MOCK mode (default)
Client by default **mock backend** se chalta hai (`client/src/mock/data.js` + `mockApi.js`): koi MongoDB/server nahi chahiye.
Like, comment, reply, register, borrow, admin changes sab kaam karte hain, lekin **page reload par data seed par wapas** aa jata hai.

| Role | Email | Password |
|---|---|---|
| User | ali@blog.com, sara@blog.com, hamza@blog.com, ayesha@blog.com | User@123 |
| User (blocked) | bilal@blog.com | User@123 |
| Admin | admin1@blog.com, admin2@blog.com | Admin@123 |

Naya register kiya hua user usi session mein login kar sakta hai (reload tak).
Real backend use karna ho: `client/.env` me `VITE_USE_MOCK=false` (aur neeche wale MongoDB steps).
Sirf mock deploy ke liye Vercel par koi env variable nahi chahiye.

## Features
- User register/login (JWT, bcrypt)
- Blog: post likhna, like, comment, reply (nested), comment like, apni post/comment delete
- Library: books borrow (14 din) aur return
- Admin login (navbar button) — credentials `.env` se: users block/delete, books CRUD, comments/posts delete, notifications (sab users ke dashboard par)

## Local chalana
```bash
cp .env.example .env        # MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD bharo
npm install
npm install --prefix client
npm run dev                 # API :5000, client :5173
```

## MongoDB Atlas
1. atlas.mongodb.com par free cluster banao
2. Database Access: user + password banao
3. Network Access: `0.0.0.0/0` allow karo (Vercel ke liye zaroori)
4. Connect → Drivers → connection string copy karke `MONGODB_URI` me daalo (database name `bloglibrary` rakho)

## Vercel deploy
1. Project GitHub par push karo
2. vercel.com → Add New → Project → repo import (Root Directory: repo root, Framework: Other)
3. Environment Variables add karo: `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
4. Deploy. `vercel.json` build, `/api/*` ko serverless function aur baaki ko React app par bhej deta hai.

Ya CLI se: `npm i -g vercel && vercel --prod`
