// This Hook will be used to manage the authentication state of the user.
import { useState } from 'react';
import { loginUser, fetchUserById, saveUserId, removeUserId } from '../services/authService';
import { useUser } from '../context/userContext';
import { User } from './../models/user.model';
import { logoutUser } from '../services/authService';
import { deleteTokenLocalStorage } from '../services/authService';

const useAuth = () => {
  const { user, setUser } = useUser();
  const [error, setError] = useState<string | null>(null);

  const checkAuth = async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const userData: User|any = await fetchUserById();
        if (userData) {
          setUser(userData);
        } else {
          removeUserId();
          setUser(null);
          deleteTokenLocalStorage();
        }
      } catch (err) {
        console.error(err);
        removeUserId();
        setUser(null);
        deleteTokenLocalStorage();
      }
    
  };

  const handleLogin = async (username: string, password: string, navigate: (path: string) => void) => {
    try {
      const userId = await loginUser(username, password);
      if (!userId) {
        return null;
      }
      saveUserId(userId);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const userData: User|any = await fetchUserById();
      setUser(userData);
      navigate('/schedule');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    }
  };

  const handleLogout = (navigate: (path: string) => void) => {
    removeUserId();
    setUser(null);
    logoutUser();
    navigate('/login');
    deleteTokenLocalStorage();
  };

  return { user, handleLogin, handleLogout, checkAuth, error };
};

export default useAuth;
