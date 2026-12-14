import { useState } from "react";
import { deleteWorkout } from "../api/workouts";
import { useWorkouts } from "../context/WorkoutsContext";
import { formatRelativeTime } from "../relativeTime";
import Icon from "./Icon";

export default function WorkoutCard({ workout, now }) {
  const { dispatch } = useWorkouts();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const created = new Date(workout.createdAt);

  async function handleDelete() {
    if (isDeleting) return;

    setIsDeleting(true);
    setError("");
    try {
      await deleteWorkout(workout._id);
      dispatch({ type: "DELETE_WORKOUT", id: workout._id });
    } catch (error) {
      setError(error.message);
      setIsDeleting(false);
    }
  }

  return (
    <article className="workout-card">
      <span className="workout-icon"><Icon name="dumbbell" size={22} /></span>
      <div className="workout-details">
        <h3>{workout.title}</h3>
        <div className="workout-meta">
          <dl>
            <div><dt>Load</dt><dd>{workout.load} kg</dd></div>
            <div><dt>Reps</dt><dd>{workout.reps}</dd></div>
          </dl>
          <time dateTime={workout.createdAt} title={created.toLocaleString()}>
            <Icon name="history" size={15} />
            {formatRelativeTime(workout.createdAt, now)}
          </time>
        </div>
        {error && <p className="error-message" role="alert">{error}</p>}
      </div>
      <button
        type="button"
        className="delete-button"
        aria-label={`Delete ${workout.title}`}
        title="Delete workout"
        onClick={handleDelete}
        disabled={isDeleting}
      >
        <Icon name="trash" size={19} />
      </button>
    </article>
  );
}
