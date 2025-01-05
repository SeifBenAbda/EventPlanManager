import { User } from "@/models/user.model";
import { getToken } from "./authService";

const API_URL = import.meta.env.VITE_API_URL;


export const fetchUserData = async () => {
  const token = getToken();
  if (!token) throw new Error('No token found fethcu ser data');

  const response = await fetch(`${API_URL}/users/me`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error('Failed to fetch user data');

  return response.json();
};

export const updateUser = async (
  updatedUser?: Partial<User>,
  newUserName? : string | null
): Promise<{ user: User }> => {
  const token = getToken();

  if (!token) throw new Error('No token found');

  const response = await fetch(`${API_URL}/users/me`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    // Directly sending the updatedUser object
    body: JSON.stringify({
      updatedUser,
      newUserName
    }),
  });

  if (!response.ok) throw new Error('Network response was not ok');

  return response.json();
};


export const createUser = async (
  createdUser?: Partial<User>,
): Promise<{ user: User }> => {
  const token = getToken();

  if (!token) throw new Error('No token found');

  const response = await fetch(`${API_URL}/users/newUser`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    // Directly sending the updatedUser object
    body: JSON.stringify({
      "user":createdUser,
    }),
  });

  if (!response.ok) throw new Error('Network response was not ok');

  return response.json();
};


export const updatePassword = async (
  newPassword? : string | null
): Promise<{ user: User }> => {
  const token = getToken();

  if (!token) throw new Error('No token found');

  const response = await fetch(`${API_URL}/users/newPassword`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    // Directly sending the updatedUser object
    body: JSON.stringify({
      newPassword
    }),
  });

  if (!response.ok) throw new Error('Network response was not ok');

  return response.json();
};
