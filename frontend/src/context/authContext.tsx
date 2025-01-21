import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { loginUser, removeUserId, saveUserId } from '../services/authService'; // Import loginUser
import { fetchUserById } from '../services/apiService';
import { User } from '../models/user.model';

interface AuthContextProps {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect( ()  => {
     fetchUserById()
      .then(data => setUser(data))
      .catch(err => {
        console.error(err);
        removeUserId(); // Clear token on error
      });
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const userId = await loginUser(username, password);
      saveUserId(userId); // Save the user ID to local storage
      const userData = await fetchUserById(); // Fetch user data
      setUser(userData);
      setError(null); // Clear any previous errors
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      throw err; // Rethrow the error to be handled in the component
    }
  };

  const logout = () => {
    removeUserId();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

