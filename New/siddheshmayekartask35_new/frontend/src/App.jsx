import { useEffect, useState } from "react";
import { getWorkouts } from "./api/workouts";
import { useWorkouts } from "./context/WorkoutsContext";
import Icon from "./components/Icon";
import WorkoutCard from "./components/WorkoutCard";
import WorkoutForm from "./components/WorkoutForm";

export default function App() {
  const { workouts, dispatch } = useWorkouts();
  const [isLoading, setIsLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getWorkouts(controller.signal);
        if (!controller.signal.aborted) {
          dispatch({ type: "SET_WORKOUTS", workouts: data });
        }
      } catch (error) {
        if (!controller.signal.aborted) setListError(error.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [dispatch, loadAttempt]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  function retry() {
    setListError("");
    setIsLoading(true);
    setLoadAttempt((current) => current + 1);
  }

  function focusForm() {
    document.getElementById("workout-title").focus();
  }

  return (
    <>
      <header className="site-header">
        <div className="page-width header-inner">
          <a className="brand" href="#" aria-label="Workout Budyyy home">
            <span className="brand-icon"><Icon name="dumbbell" size={23} /></span>
            Workout Budyyy<span className="brand-dot" aria-hidden="true">.</span>
          </a>
          <nav aria-label="Main navigation">
            <a className="nav-link" href="#workouts"><Icon name="history" size={17} /> Workout Log</a>
          </nav>
        </div>
      </header>

      <main className="page-width">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-content">
            <h1 id="page-title">Workout <span>Budyyy</span></h1>
            <p>Log your lifts. Track your reps.</p>
          </div>
        </section>

        <div className="dashboard">
          <section id="workouts" className="workouts-section" aria-labelledby="workouts-heading">
            <header className="section-heading">
              <h2 id="workouts-heading">Workout history</h2>
              {!isLoading && !listError && (
                <span className="workout-count">
                  {workouts.length} {workouts.length === 1 ? "workout" : "workouts"}
                </span>
              )}
            </header>

            {isLoading && <p className="status-panel" role="status">Loading workouts…</p>}
            {listError && (
              <div className="status-panel">
                <span className="empty-icon"><Icon name="alert" size={25} /></span>
                <h3>Couldn’t load workouts</h3>
                <p role="alert">{listError}</p>
                <button className="text-button" type="button" onClick={retry}>Try again <Icon name="arrow" size={17} /></button>
              </div>
            )}
            {!isLoading && !listError && workouts.length === 0 && (
              <div className="status-panel">
                <span className="empty-icon"><Icon name="dumbbell" size={29} /></span>
                <h3>No workouts yet</h3>
                <p>Your logged workouts will appear here.</p>
                <button className="text-button" type="button" onClick={focusForm}>
                  Add your first workout <Icon name="arrow" size={17} />
                </button>
              </div>
            )}

            {workouts.length > 0 && (
              <ul className="workout-list">
                {workouts.map((workout) => (
                  <li key={workout._id}><WorkoutCard workout={workout} now={now} /></li>
                ))}
              </ul>
            )}
          </section>

          <WorkoutForm canSubmit={!isLoading && !listError} />
        </div>
      </main>
    </>
  );
}
