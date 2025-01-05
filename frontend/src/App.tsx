import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import useAuth from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import SchedulePage from './pages/SchedulePage';
import Loading from './design/atoms/loading';


const App: React.FC = () => {
  const { user, checkAuth } = useAuth(); // Use the hook to get user data and determine login state
  const [loading, setLoading] = useState(true); // Add loading state
  const [isMobile, setIsMobile] = useState(window.innerWidth < 800); // Add state to track screen size

  useEffect(() => {
    const initializeAuth = async () => {
      await checkAuth(); // Check authentication state
      setLoading(false); // Set loading to false once authentication is checked
    };

    initializeAuth();

    const handleResize = () => {
      setIsMobile(window.innerWidth < 800);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (isMobile) {
    return <div style={{ textAlign: 'center', marginTop: '50%' }}>Mobile Version Coming Soon</div>;
  }

  const isLoggedIn = Boolean(user); // Check if the user is logged in based on the hook

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/login"} />} />
      </Routes>
    </Router>
  );
};

export default App;