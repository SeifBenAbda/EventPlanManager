import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import useAuth from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import Loading from './design/atoms/loading';
import SchedulePage from './pages/SchedulePage';
import TicketPage from './pages/TicketPage';
import LogPage from './pages/LogPage';
import MessagePage from './pages/MessagePage';
import { ProfilePage } from './pages/ProfilePage';

const App: React.FC = () => {
  const { user, checkAuth } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      await checkAuth();
      setLoading(false);
    };

    initializeAuth();

  }, []);

  if (loading) {
    return <Loading />;
  }


  const isLoggedIn = Boolean(user);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path='/tickets' element={<TicketPage />} />
        <Route path='/logs' element={<LogPage />} />
        <Route path='/profile' element={<ProfilePage />} />
        <Route path='/tickets/:ticketId/messages' element={<MessagePage />} />
        <Route path="*" element={<Navigate to={isLoggedIn ? "/schedule" : "/login"} />} />
      </Routes>
    </Router>
  );
};

export default App;