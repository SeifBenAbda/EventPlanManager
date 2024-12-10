import React from "react";
import HomePage from "./pages/HomePage";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "./App.css";
import DashboardPage from "./pages/DashboardPage";
import LocationPage from "./pages/LocationPage";
import SchedulePage from "./pages/SchedulePage";
import LoginPage from "./pages/LoginPage";

function App() {
 
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/Dashboard" element={<DashboardPage />} />
        <Route path="/Location" element={<LocationPage />} />
        <Route path="/Schedule" element={<SchedulePage />} />
      </Routes>
    </Router>
  );
}

export default App
