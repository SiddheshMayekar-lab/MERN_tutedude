# Workout Budyyy

A MERN workout log for recording exercises, loads in kilograms, and reps. The React dashboard loads workouts newest first and uses Context with `useReducer` to update the list after a successful save or delete.

## Prerequisites

- Node.js 22.12 or newer and npm
- A MongoDB Atlas cluster and a database user with read and write access to the workout database
- Your IP address added to the Atlas project's Network Access list

## Run the backend

From the repository root:

```sh
cd backend
npm ci
```

Copy `backend/.env.example` to `backend/.env`. Set `MONGO_URL` to your Atlas connection string, including the database name after the host. Keep `PORT=4000` unless you need a different port.

```sh
npm run dev
```

The API listens at `http://localhost:4000` after MongoDB connects. Keep your local `.env` out of Git.

## Run the frontend

In a second terminal, from the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. Vite forwards `/api` to the backend on port 4000. If you changed the backend port, set `WORKOUT_API_TARGET=http://localhost:<port>` in `frontend/.env.local` and restart Vite.

Run `npm run build` in `frontend` to generate the production bundle in `frontend/dist`. With the backend running, `npm run preview` serves that bundle locally.

## API

| Method | Endpoint | Success | Result |
| --- | --- | --- | --- |
| GET | `/api/workouts` | `200` | Workouts sorted newest first |
| POST | `/api/workouts` | `201` | The created workout, including its ID and timestamps |
| DELETE | `/api/workouts/:id` | `200` | The deleted workout |

Send POST requests as JSON, for example `{"title":"Hamstrings","load":22.5,"reps":12}`. Title must contain text, load must be a number at least 0, and reps must be a positive whole number. Invalid input returns `400` with an `error` message and field errors for invalid workout data. Deleting a valid ID that does not exist returns `404`.
