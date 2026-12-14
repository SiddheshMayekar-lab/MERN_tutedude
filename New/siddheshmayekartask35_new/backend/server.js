const path = require("node:path");
const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const workoutRoutes = require("./routes/workout");

const app = express();

app.use(express.json());
app.get("/", (_req, res) => res.json({ message: "Workout Buddy API" }));
app.use("/api/workouts", workoutRoutes);
app.use((_req, res) => res.status(404).json({ error: "Route not found." }));

app.use((error, _req, res, _next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Send a valid JSON request body." });
  }

  if (error.status === 413) {
    return res.status(413).json({ error: "The request body is too large." });
  }

  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: "The request could not be read." });
  }

  console.error("Workout API error:", error.name);
  return res.status(500).json({ error: "Something went wrong. Please try again." });
});

async function start() {
  dotenv.config({ path: path.join(__dirname, ".env"), quiet: true });
  if (!process.env.MONGO_URL) {
    throw new Error("Set MONGO_URL in backend/.env before starting the API.");
  }

  const port = process.env.PORT || 4000;
  try {
    await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 10000 });
  } catch (error) {
    throw new Error(`MongoDB connection failed (${error.code || error.name}). Check MONGO_URL and Atlas Network Access.`);
  }

  app.listen(port, () => {
    console.log(`MongoDB connected. Workout API listening at http://localhost:${port}`);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = app;
