const path = require("node:path");
const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const workoutRoutes = require("./routes/workout");

dotenv.config({
  path: path.join(__dirname, ".env"),
  quiet: true,
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
let connectionPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL is not configured.");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URL, {
        serverSelectionTimeoutMS: 10000,
      })
      .then(() => {
        console.log("MongoDB connected successfully.");
        return mongoose.connection;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}

// Home route
app.get("/", (_req, res) => {
  res.json({
    message: "Workout Buddy API",
  });
});

// Database connection middleware
app.use("/api/workouts", async (_req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("MongoDB connection failed:", error.name);

    res.status(503).json({
      error: "Database connection failed. Please try again.",
    });
  }
});

// Workout routes
app.use("/api/workouts", workoutRoutes);

// Invalid routes
app.use((_req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

// Error handling
app.use((error, _req, res, _next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Send a valid JSON request body.",
    });
  }

  if (error.status === 413) {
    return res.status(413).json({
      error: "The request body is too large.",
    });
  }

  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({
      error: "The request could not be read.",
    });
  }

  console.error("Workout API error:", error.name);

  return res.status(500).json({
    error: "Something went wrong. Please try again.",
  });
});

// Local development server
async function start() {
  const port = process.env.PORT || 4000;

  await connectDB();

  app.listen(port, () => {
    console.log(`Workout API listening at http://localhost:${port}`);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

// Export for Vercel
module.exports = app;
