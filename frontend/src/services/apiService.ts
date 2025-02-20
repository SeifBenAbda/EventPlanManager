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


interface ApiResponse {
  users: User[];
  status: number;
}


export const fetchAllUsers = async (): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_URL}/users`, {
      credentials: 'include',
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to fetch users: ${response.statusText}`);
    }

    const data = await response.json();

    // Ensure the data matches the User interface
    const users: User[] = data.users.map((user: User) => ({
      _id: user._id,
      username: user.username,
      role: user.role,
      created_at: new Date(user.created_at), // Convert to Date object
    }));

    // Return the response data directly, as it already matches ApiResponse
    return {
      users,
      status: data.status, // Use the status from the response
    };
  } catch (err) {
    console.error("Error fetching users:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return { users: [], status: 500 };
  }
};