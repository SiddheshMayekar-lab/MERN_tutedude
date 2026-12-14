import { useState } from "react";
import { createWorkout } from "../api/workouts";
import { useWorkouts } from "../context/WorkoutsContext";
import Icon from "./Icon";

const emptyValues = { title: "", load: "", reps: "" };
const fields = [
  { name: "title", label: "Workout title", type: "text", placeholder: "e.g. Chest press" },
  { name: "load", label: "Load (kg)", type: "number", placeholder: "e.g. 40", min: 0, step: "any" },
  { name: "reps", label: "Reps", type: "number", placeholder: "e.g. 12", min: 1, step: 1 },
];

export default function WorkoutForm({ canSubmit }) {
  const { dispatch } = useWorkouts();
  const [values, setValues] = useState(emptyValues);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSaved(false);
    setError((current) => {
      if (!current?.fields) return null;
      const nextFields = { ...current.fields };
      delete nextFields[name];
      return Object.keys(nextFields).length ? { ...current, fields: nextFields } : null;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit || isSaving) return;

    setIsSaving(true);
    setError(null);
    setSaved(false);

    try {
      const workout = await createWorkout({
        title: values.title,
        load: values.load === "" ? null : Number(values.load),
        reps: values.reps === "" ? null : Number(values.reps),
      });
      dispatch({ type: "CREATE_WORKOUT", workout });
      setValues(emptyValues);
      setSaved(true);
    } catch (error) {
      setError({ message: error.message, fields: error.fields });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="form-card" aria-labelledby="form-heading">
      <header className="form-heading">
        <span className="form-icon"><Icon name="plus" size={22} /></span>
        <h2 id="form-heading">Add a New Workout</h2>
      </header>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={isSaving}>
          <legend className="visually-hidden">Workout details</legend>
          <div className="fields">
            {fields.map(({ name, label, ...input }) => {
              const fieldError = error?.fields?.[name];
              return (
                <div className={`field field--${name}`} key={name}>
                  <label htmlFor={`workout-${name}`}>{label}</label>
                  <input
                    {...input}
                    id={`workout-${name}`}
                    name={name}
                    value={values[name]}
                    onChange={handleChange}
                    aria-invalid={fieldError ? true : undefined}
                    aria-describedby={fieldError ? `error-${name}` : undefined}
                    required
                  />
                  {fieldError && <small className="field-error" id={`error-${name}`}>{fieldError}</small>}
                </div>
              );
            })}
          </div>
        </fieldset>

        <button className="primary-button" type="submit" disabled={!canSubmit || isSaving}>
          <Icon name="plus" size={19} />
          {isSaving ? "Adding workout…" : "Add Workout"}
        </button>

        {error && <p className="form-message error-message" role="alert"><Icon name="alert" size={17} />{error.message}</p>}
        {saved && <p className="form-message success-message" role="status"><Icon name="check" size={17} />Workout added.</p>}
      </form>
    </section>
  );
}
