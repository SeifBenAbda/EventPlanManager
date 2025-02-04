import { User } from "@/models/user.model";
import { getUserId } from "./authService";


const API_URL = import.meta.env.VITE_API_URL;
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
    console.error("Error fetching user:", err);
    return null;
  }
  return null;
};
