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
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SubscribePage from './pages/SubscribePage';

const App: React.FC = () => {
  const { user, checkAuth } = useAuth();
  const [loading, setLoading] = useState(true);
  const queryClient = new QueryClient();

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

  console.log("User : ", user);
  const isLoggedIn = user !== null && user !== undefined;

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/schedule" element={isLoggedIn ? <SchedulePage /> : <Navigate to="/login" />} />
          <Route path="/tickets" element={isLoggedIn ? <TicketPage /> : <Navigate to="/login" />} />
          <Route path="/logs" element={isLoggedIn ? <LogPage /> : <Navigate to="/login" />} />
          <Route path="/profile" element={isLoggedIn ? <ProfilePage /> : <Navigate to="/login" />} />
          <Route path="/tickets/:ticketId/messages" element={isLoggedIn ? <MessagePage /> : <Navigate to="/login" />} />
          <Route path="/subscribe" element={isLoggedIn ? <SubscribePage /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={isLoggedIn ? "/schedule" : "/login"} />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
};

export default App;