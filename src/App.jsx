import { useState } from "react";
import "./App.css";
import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="header">
        <h1>📚 Study Planner</h1>
        <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Dark" : "🌙Light"}
        </button>
      </div>

      <SessionForm />
      <SessionList />
    </div>
  );
}

export default App;
