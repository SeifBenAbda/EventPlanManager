import { Schedule } from "@/models/schedule.model";

const API_URL = import.meta.env.VITE_API_URL;

interface fetchSchedulesResponse {
  schedules: Schedule[];
}

export const fetchAllSchedules = async (): Promise<fetchSchedulesResponse> => {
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
  return { schedules };
};

export const fetchUserSchedules = async (userId: string): Promise<fetchSchedulesResponse> => {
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
  return { schedules };
};

export const createSchedule = async (newSchedule: Schedule) => {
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
};

export const updateSchedule = async (updatedSchedule: Schedule) => {
  const response = await fetch(`${API_URL}/schedules/${updatedSchedule._id}`, {
    credentials: "include",
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedSchedule),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to update schedule");
  }
  const data = await response.json();
  return data.schedule;
};

export const deleteSchedule = async (scheduleId: string) => {
  const response = await fetch(`${API_URL}/schedules/${scheduleId}`, {
    credentials: "include",
    method: "DELETE",
  });
  
  if (!response.ok) {
    throw new Error(`Failed to delete schedule: ${response.statusText}`);
  }
};
