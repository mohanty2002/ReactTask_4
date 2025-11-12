import React, { useState } from "react";
import WeatherDashboard from "./Components/WeatherDashboard";
import UserManagement from "./Components/UserManagement";

function App() {
  const [view, setView] = useState("weather");

  return (
      <div>
      <h1 style={{ textAlign: "center" }}>React Assignments</h1>

      <button onClick={() => setView("weather")}>🌤 Weather Dashboard</button>
      <button onClick={() => setView("user")}>👥 User Management</button>

      {view === "weather" ? <WeatherDashboard /> : <UserManagement />}
    </div>
  );
}

export default App;
