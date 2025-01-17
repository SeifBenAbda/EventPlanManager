// This Hook will be used to manage the authentication state of the user.
import { useState } from 'react';
import { loginUser, fetchUserById, saveUserId, removeUserId } from '../services/authService';
import { useUser } from '../context/userContext';
import { User } from './../models/user.model';



const useAuth = () => {
  const { user, setUser } = useUser();
  const [error, setError] = useState<string | null>(null);

  const checkAuth = async () => {
      try {
        const userData: User|any = await fetchUserById(); // Get user data with valid token
        if (userData) {
          console.log('User data:', userData);
          setUser(userData);
        } else {
          removeUserId(); // Token is invalid
          setUser(null);
        }
      } catch (err) {
        removeUserId();
        setUser(null);
      }
    
  };

  const handleLogin = async (username: string, password: string, navigate: (path: string) => void) => {
    try {
      const userId = await loginUser(username, password);
      saveUserId(userId);
      const userData: User|any = await fetchUserById();
      setUser(userData);
      //TODO : navigate to the home page
      navigate('/home');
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
    navigate('/login');
  };

  return { user, handleLogin, handleLogout, checkAuth, error };
};

export default useAuth;
