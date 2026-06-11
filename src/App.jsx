import React, {
  lazy,
  Suspense,
  useContext,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  ThemeContext,
} from "./context/ThemeContext";

import "./App.css";

const Home = lazy(() =>
  import("./pages/Home")
);

const Tasks = lazy(() =>
  import("./pages/Tasks")
);

function App() {
  const {
    theme,
    toggleTheme,
  } = useContext(ThemeContext);

  return (
    <div className={`${theme} app-container`}>
    <BrowserRouter>
  <div className="main-container">
   <div className="header">
  <h1>Task Manager App</h1>

  <button
    className="theme-btn"
    onClick={toggleTheme}
  >
    {theme === "light"
      ? "🌙"
      : "☀️"}
  </button>
</div>

    <hr />

    <nav>
      <Link to="/">Home</Link>
      <Link to="/tasks">Tasks</Link>
    </nav>

    <Suspense fallback={<h3>Loading...</h3>}>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/tasks"
          element={<Tasks />}
        />
      </Routes>
    </Suspense>

  </div>
</BrowserRouter>
    </div>
  );
}

export default App;