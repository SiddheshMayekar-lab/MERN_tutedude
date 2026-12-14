const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Enter a workout title."],
      trim: true,
    },
    load: {
      type: Number,
      required: [true, "Enter a load in kilograms."],
      min: [0, "Load must be at least 0 kg."],
      validate: [Number.isFinite, "Load must be a finite number."],
    },
    reps: {
      type: Number,
      required: [true, "Enter the number of reps."],
      min: [1, "Reps must be at least 1."],
      validate: [Number.isSafeInteger, "Reps must be a whole number."],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Workout", workoutSchema);
