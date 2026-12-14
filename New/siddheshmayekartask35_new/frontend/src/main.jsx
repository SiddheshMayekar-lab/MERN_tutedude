import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { WorkoutsProvider } from "./context/WorkoutsContext";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WorkoutsProvider>
      <App />
    </WorkoutsProvider>
  </StrictMode>,
);
