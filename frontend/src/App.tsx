<<<<<<< HEAD
import './styles/index.css'
=======
import React from "react";
import HomePage from "./pages/HomePage";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "./App.css";
import DashboardPage from "./pages/DashboardPage";
import LocationPage from "./pages/LocationPage";
import SchedulePage from "./pages/SchedulePage";
import LoginPage from "./pages/LoginPage";
>>>>>>> 2730e4626b1afa7e3382f9664c99ea0e5f3ecd3c

function App() {
 
  return (
<<<<<<< HEAD
    <div className='w-full h-screen bg-blueCiel text-center'>
      Hello WORLDDD
    </div>
  )
=======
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
>>>>>>> 2730e4626b1afa7e3382f9664c99ea0e5f3ecd3c
}

export default App
