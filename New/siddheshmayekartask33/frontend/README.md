# Part 2 - React integration
Run `npm install`, copy `.env.example` to `.env`, and run `npm run dev`. Open http://localhost:5173 with the backend running.

Axios connects the frontend to the API. React state handles the form, filters, loading and errors. After a successful mutation the list is fetched again to stay synchronized with MongoDB. Aborted search requests prevent stale results.

Manual checks: create a task, refresh the browser, edit it, search by title, toggle status, filter completed tasks, delete it and stop the backend to verify the error message. Run `npm run build` before deployment.
