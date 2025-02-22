import { Schedule } from "@/models/schedule.model";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchAllSchedules = async () => {
  try {
    const response = await fetch(`${API_URL}/schedules`, {
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch schedules: ${response.statusText}`);
    }
    const data = await response.json();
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
  } catch (error) {
    throw error;
  }
};

export const fetchUserSchedules = async (userId: string) => {
  try {
    const response = await fetch(`${API_URL}/schedules/user/${userId}`, {
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch schedules: ${response.statusText}`);
    }
    const data = await response.json();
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
  } catch (error) {
    throw error;
  }
};

export const createSchedule = async (newSchedule: Schedule) => {
  try {
    const response = await fetch(`${API_URL}/schedules`, {
      credentials: "include",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newSchedule),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to add schedule");
    }
    const data = await response.json();
    return data.schedule;
  } catch (error) {
    throw error;
  }
};

export const deleteSchedule = async (scheduleId: string) => {
  try {
    const response = await fetch(`${API_URL}/schedules/${scheduleId}`, {
      credentials: "include",
      method: "DELETE",
    });
    
    if (!response.ok) {
      throw new Error(`Failed to delete schedule: ${response.statusText}`);
    }
  } catch (error) {
    throw error;
  }
};

  // const getSchedulesByUser = async (userId: string) => {
  //   try {
  //     const response = await fetch(
  //       `http://localhost:4000/schedules/user/${userId}`,
  //       {
  //         credentials: "include",
  //       }
  //     );
  //     if (!response.ok) {
  //       throw new Error(`Failed to fetch schedules: ${response.statusText}`);
  //     }
  //     const data = await response.json();
  //     console.log("Schedules:", data.schedules);
  //     setSchedules(data.schedules);
  //   } catch (error) {
  //     if (error instanceof Error) {
  //       console.error("Error fetching user:", error.message);
  //     } else {
  //       console.error("Unexpected error:", error);
  //     }
  //   }
  // }

  // const getAllUsers = async () => {
  //   try {
  //     const response = await fetch("http://localhost:4000/users/", {
  //       credentials: "include",
  //     });
  //     if (!response.ok) {
  //       throw new Error(`Failed to fetch users: ${response.statusText}`);
  //     }
  //     const data = await response.json();
  //     setAllUsers(data.users);
  //   } catch (error) {
  //     if (error instanceof Error) {
  //       console.error("Error fetching user:", error.message);
  //     } else {
  //       console.error("Unexpected error:", error);
  //     }
  //   }
  // };

  // const handleUpdateEvent = async (updatedEvent: Schedule) => {
  //   try {
  //     const response = await fetch(
  //       `http://localhost:4000/schedules/${updatedEvent._id}`,
  //       {
  //         credentials: "include",
  //         method: "PUT",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(updatedEvent),
  //       }
  //     );
  //     if (!response.ok) {
  //       throw new Error(`Failed to update schedule: ${response.statusText}`);
  //     }
  //     // Update the schedules list with the newly added schedule
  //     getAllSchedules();
  //   } catch (error) {
  //     if (error instanceof Error) {
  //       console.error("Error updating schedule:", error.message);
  //     } else {
  //       console.error("Unexpected error:", error);
  //     }
  //   }
  // };