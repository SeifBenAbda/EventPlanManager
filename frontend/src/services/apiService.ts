import { User } from "@/models/user.model";
import { getUserId } from "./authService";
import { Schedule } from "@/models/schedule.model";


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


interface fetchUsersResponse {
  users: User[];
  status: number;
}

export const fetchAllUsers = async (): Promise<fetchUsersResponse> => {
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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const users: User[] = data.users.map((user: any) => ({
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



interface updateUserResponse {
  user: User;
  status: number;
}

export const updateUser = async (updatedUser: User): Promise<updateUserResponse> => {
  try {
    const response = await fetch(`${API_URL}/users/${updatedUser._id}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to update user ${updatedUser.username} : ${response.statusText}`);
    }

    const data = await response.json();

    
    const user: User = {
      _id: data.user._id,
      username: data.user.username,
      role: data.user.role,
      created_at: new Date(data.user.created_at),
    };

    return {
      user,
      status: data.status, // Use the status from the response
    };
  } catch (err) {
    console.error("Error fetching users:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return { users: [], status: 500 };
  }
};

export const updateUserPassword = async (updatedUser: CreatedUser,userId  : string): Promise<updateUserResponse> => {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to update user ${updatedUser.username} : ${response.statusText}`);
    }

    const data = await response.json();

    
    const user: User = {
      _id: data.user._id,
      username: data.user.username,
      role: data.user.role,
      created_at: new Date(data.user.created_at),
    };

    return {
      user,
      status: data.status, // Use the status from the response
    };
  } catch (err) {
    console.error("Error fetching users:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return { users: [], status: 500 };
  }
};



interface CreatedUser {
  username: string;
  password: string;
  role: string;
}
export const createUser = async (createdUser: CreatedUser): Promise<updateUserResponse> => {
  try {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(createdUser),
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to create a new user: ${response.statusText}`);
    }

    const data = await response.json();

    
    const user: User = {
      _id: data.user._id,
      username: data.user.username,
      role: data.user.role,
      created_at: new Date(data.user.created_at),
    };

    return {
      user,
      status: data.status, // Use the status from the response
    };
  } catch (err) {
    console.error("Error fetching users:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return { users: [], status: 500 };
  }
};

export const deleteUser = async (userId: string): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'DELETE',
      credentials: 'include',
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to delete user: ${response.statusText}`);
    }

    // No need to return data for DELETE requests
  } catch (err) {
    console.error("Error fetching users:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return { users: [], status: 500 };
  }
}


export const fetchUserSchedules = async (userId: string): Promise<Schedule[]> => {
  try {
    const response = await fetch(`${API_URL}/schedules/user/${userId}`, {
      credentials: 'include',
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to fetch schedules for user: ${response.statusText}`);
    }

    const data = await response.json();
    // Ensure the data matches the Schedule interface
    const schedules: Schedule[] = data.schedules.map((schedule: Schedule) => ({
      _id: schedule._id,
      title: schedule.title,
      description: schedule.description,
      location: schedule.location,
      start_time: new Date(schedule.start_time),
      end_time: new Date(schedule.end_time),
      created_at: new Date(schedule.created_at),
      created_by: schedule.created_by,
      participants: schedule.participants,
    }));

    return schedules;
  } catch (err) {
    console.error("Error fetching user schedules:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return [];
  }
}


export const updateSchedule = async (updatedSchedule: Schedule): Promise<Schedule> => {
  try {
    const response = await fetch(`${API_URL}/schedules/${updatedSchedule._id}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedSchedule),
    });

    if (!response.ok) {
      // Handle non-OK responses
      throw new Error(`Failed to update schedule: ${response.statusText}`);
    }

    const data = await response.json();

    // Ensure the data matches the Schedule interface
    const schedule: Schedule = {
      _id: data.schedule._id,
      title: data.schedule.title,
      description: data.schedule.description,
      location: data.schedule.location,
      start_time: new Date(data.schedule.start_time),
      end_time: new Date(data.schedule.end_time),
      created_at: new Date(data.schedule.created_at),
      created_by: data.schedule.created_by,
      participants: data.schedule.participants,
    };

    return schedule;
  } catch (err) {
    console.error("Error updating schedule:", err);
    // Throw the error or return a default ApiResponse object
    throw err; // or return [];
  }
}