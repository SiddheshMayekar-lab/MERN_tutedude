import { createContext, useContext, useReducer } from "react";

const WorkoutsContext = createContext(null);

function workoutsReducer(workouts, action) {
  switch (action.type) {
    case "SET_WORKOUTS":
      return action.workouts;
    case "CREATE_WORKOUT":
      return [action.workout, ...workouts];
    case "DELETE_WORKOUT":
      return workouts.filter((workout) => workout._id !== action.id);
    default:
      throw new Error(`Unknown workout action: ${action.type}`);
  }
}

export function WorkoutsProvider({ children }) {
  const [workouts, dispatch] = useReducer(workoutsReducer, []);
  return (
    <WorkoutsContext.Provider value={{ workouts, dispatch }}>
      {children}
    </WorkoutsContext.Provider>
  );
}

export function useWorkouts() {
  const context = useContext(WorkoutsContext);
  if (!context) {
    throw new Error("useWorkouts must be used inside WorkoutsProvider.");
  }
  return context;
}
