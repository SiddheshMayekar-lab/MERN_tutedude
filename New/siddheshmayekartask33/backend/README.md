# Part 1 - Express To-Do API
Install Node.js 20+ and MongoDB, or use MongoDB Atlas. Run `npm install`, copy `.env.example` to `.env`, set MONGO_URI and run `npm run dev`.

Endpoints (base: http://localhost:5000/api/tasks):
- GET / : list tasks; optional ?search=word
- POST / : create with JSON title and optional description
- PUT /:id : update task details
- PATCH /:id/status : JSON status (pending or completed)
- DELETE /:id : delete task

Import the Postman collection from the project root. Run Create first to populate taskId, then list, search, edit, status and delete. Check that an empty title returns 400 and a missing valid ID returns 404.

Controllers handle requests, services handle database operations, and the model validates stored data. Central error middleware handles failures.
