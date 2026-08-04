import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import SavedTrips from "./pages/SavedTrips";
import Trains from "./pages/Trains";
import Flights from "./pages/Flights";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  useEffect(() => {
    const darkMode = localStorage.getItem("darkMode") === "true";
    document.documentElement.classList.toggle("dark", darkMode);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/trains" element={<Trains />} />
      <Route path="/flights" element={<Flights />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/saved-trips" element={<SavedTrips />} />
      </Route>

      <Route path="*" element={<Landing />} />
    </Routes>
  );
}

export default App;
