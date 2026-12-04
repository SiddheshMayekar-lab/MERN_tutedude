# Schema Reference - Task 34

A small MERN application showing how a Post references a User using Mongoose.

## Run locally
Install Node.js 20+ and start a local MongoDB server, or use MongoDB Atlas.

Terminal 1:
```sh
cd server
npm install
npm run dev
```
For Atlas, copy server/.env.example to server/.env and replace MONGO_URI with your connection string before starting.

Terminal 2 (from project root):
```sh
cd client
npm install
npm run dev
```
Open the Vite URL printed in the terminal (usually http://localhost:5173).

## API
- POST /users: {"name":"Demo User","email":"demo@example.com"}
- GET /users: list users for the author dropdown.
- POST /posts: {"title":"First post","content":"Hello","user":"<existing user _id>"}
- GET /posts: list posts with populated user name and email.

The Post schema stores a User ObjectId with ref: 'User'. The GET route uses populate('user', 'name email') to retrieve related data.

## Manual browser test
Create a user, select that user as author, publish a post, and verify the name and email appear. Refresh and confirm the post persists. Try a duplicate email and verify an error appears. These are test instructions, not completed test results.

## Deployment
Create a MongoDB Atlas database and configure database credentials and network access for your backend host. Deploy the server folder as a Render web service with build command npm install and start command npm start. Set MONGO_URI in its environment. Deploy the client folder on Vercel using Vite, build command npm run build and output directory dist. Set VITE_API_URL to the public backend URL (without trailing slash). Redeploy after setting it. Do not commit credentials. This demo has public read/write endpoints; use only test data and add authentication and restricted CORS before production use.
