import vercelConfig from "../../vercel.json";

const apiRewrite = vercelConfig.rewrites.find(({ source }) => source === "/api/:path*");
const vercelApiOrigin = new URL(apiRewrite.destination).origin;
const defaultApiOrigin = window.location.hostname.endsWith(".vercel.app")
  ? vercelApiOrigin
  : "";
const API_URL = (import.meta.env.VITE_API_URL?.trim() || defaultApiOrigin).replace(/\/+$/, "");

async function request(path = "", options) {
  let response;

  try {
    response = await fetch(`${API_URL}/api/workouts${path}`, options);
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Could not reach the workout server. Please try again.");
  }

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");

  if (!isJson) {
    throw new Error("The workout server is unavailable. Please try again.");
  }

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(
      data.error || "The request failed. Please try again.",
    );
    error.fields = data.fields;
    throw error;
  }

  return data;
}

export function getWorkouts(signal) {
  return request("", { signal });
}

export function createWorkout(workout) {
  return request("", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(workout),
  });
}

export function deleteWorkout(id) {
  return request(`/${encodeURIComponent(id)}`, { method: "DELETE" });
}
