import { User } from "../models/user.model";

const API_URL = import.meta.env.VITE_API_URL;

export const saveTokenLocalStorage = (token: string) => {
  localStorage.setItem('token', token);
};

export const deleteTokenLocalStorage = () => {
  localStorage.removeItem('token');
};

if (!API_URL) {
  throw new Error('API_URL is not defined in the environment variables');
}

export const saveUserId = (userId: string) => {
  localStorage.setItem('userId', userId);
};

export const getUserId = (): string | null => {
  return localStorage.getItem('userId');
};

export const removeUserId = () => {
  localStorage.removeItem('userId');
};

export const loginUser = async (username: string, password: string) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', // Add this line
    body: JSON.stringify({ username, password }),
  });
  

  if (!response.ok) {
    return null;
  }

  const user = await response.json();
  saveTokenLocalStorage(user["token"]);
  return user["_id"];
};

export const logoutUser = async () => {
  fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });
};

export const fetchUserById = async (): Promise<User | null> => {
  try {
    const userId = getUserId();
    if (userId) {
      const response = await fetch(`${API_URL}/users/${userId}`, {
        credentials: 'include',
      });

      if (!response.ok) return null;

      const data = await response.json();
      // Ensure the data matches the User interface
      const user: User = {
        _id: data["user"]["_id"],
        username: data["user"]["username"],
        role: data["user"]["role"],
        created_at: new Date(data["user"]["created_at"]),
      };

      return user;
    }
  } catch (err) {
    console.error('Failed to fetch user:', err);
    return null;
  }
  return null;
};
