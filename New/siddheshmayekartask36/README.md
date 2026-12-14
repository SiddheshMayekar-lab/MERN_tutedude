# Task 36 - JWT Authentication

Requires Node.js 20.19+ or 22.12+.

Backend: cd backend, npm install, copy .env.example to .env, replace JWT_SECRET with a random secret, npm run dev.
Frontend (separate terminal): cd frontend, npm install, npm run dev.
Open http://localhost:5173.

POST /register and POST /login accept JSON username and password. GET /protected requires Authorization: Bearer TOKEN.

Manual tests: register, reject duplicate username, reject incorrect password, login, refresh dashboard, logout, request protected endpoint without token (401).

Users are stored in memory and lost on restart. Local storage is used as required by the assignment; production systems need stronger session storage, persistent database, rate limiting and HTTPS. Do not deploy this in-memory implementation as a production service.
