import React, { useState } from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";

function Home() {
  return (
    <section className="panel">
      <p className="tag">MY PORTAL</p>
      <h1>Welcome to My Portal</h1>
      <p>A simple React application with multiple pages and easy navigation.</p>
      <Link className="button" to="/dashboard">
        View Dashboard
      </Link>
    </section>
  );
}

function Dashboard() {
  return (
    <section className="panel">
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard. Explore the available sections below.</p>
      <div className="cards">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Create account</Link>
      </div>
    </section>
  );
}

function AccountForm({ signup = false }) {
  const [message, setMessage] = useState("");
  return (
    <section className="panel form-panel">
      <h1>{signup ? "Create account" : "Login"}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("Demo form submitted. No account data is stored.");
        }}
      >
        {signup && (
          <label>
            Name
            <input required type="text" autoComplete="name" />
          </label>
        )}
        <label>
          Email
          <input required type="email" autoComplete="email" />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            minLength={6}
            autoComplete={signup ? "new-password" : "current-password"}
          />
        </label>
        <button>{signup ? "Sign up" : "Login"}</button>
        <p role="status">{message}</p>
      </form>
      <p>
        {signup ? "Already registered? " : "New here? "}
        <Link to={signup ? "/login" : "/signup"}>
          {signup ? "Login" : "Sign up"}
        </Link>
      </p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <header>
        <Link className="brand" to="/">
          My Portal
        </Link>
        <nav>
          <NavLink end to="/">
            Home
          </NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/signup">Signup</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<AccountForm key="login" />} />
          <Route path="/signup" element={<AccountForm key="signup" signup />} />
          <Route
            path="*"
            element={
              <section className="panel">
                <h1>Page not found</h1>
                <Link to="/">Return home</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer>React Router DOM Project</footer>
    </>
  );
}
