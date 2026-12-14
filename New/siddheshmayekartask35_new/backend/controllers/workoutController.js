const mongoose = require("mongoose");
const Workout = require("../models/workoutModel");

async function getWorkouts(_req, res) {
  const workouts = await Workout.find().sort({ createdAt: -1, _id: -1 });
  return res.json(workouts);
}

async function createWorkout(req, res) {
  const { title, load, reps } = req.body ?? {};
  const fields = {};

  if (typeof title !== "string" || !title.trim()) {
    fields.title = "Enter a workout title.";
  }
  if (!Number.isFinite(load) || load < 0) {
    fields.load = "Enter a load of 0 kg or more.";
  }
  if (!Number.isSafeInteger(reps) || reps < 1) {
    fields.reps = "Enter a positive whole number of reps.";
  }

  if (Object.keys(fields).length) {
    return res.status(400).json({ error: "Check the highlighted fields.", fields });
  }

  const workout = await Workout.create({ title, load, reps });
  return res.status(201).json(workout);
}

async function deleteWorkout(req, res) {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: "Invalid workout ID." });
  }

  const workout = await Workout.findByIdAndDelete(id);
  if (!workout) {
    return res.status(404).json({ error: "Workout not found." });
  }

  return res.json(workout);
}

module.exports = { getWorkouts, createWorkout, deleteWorkout };
