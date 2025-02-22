import React from "react";
import ScheduleGridTemplate from "../design/templates/ScheduleGridTemplate";
import { useState, useEffect } from "react";
import { Schedule } from "../models/schedule.model";
import { User } from "../models/user.model";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/userContext";
import { getUserById, fetchAllUsers } from "@/services/userService";
import { useDeleteSchedule, useUpdateSchedule, useCreateSchedule } from "@/hooks/useSchedule";
import { fetchAllSchedules, fetchUserSchedules } from "@/services/scheduleService";
import io from "socket.io-client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const SchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = new QueryClient();
  const { user } = useUser();
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const createScheduleMutation = useCreateSchedule();
  const updateScheduleMutation = useUpdateSchedule();
  const deleteScheduleMutation = useDeleteSchedule();

  const getAllSchedules = async () => {
    try {
      const schedules = await fetchAllSchedules();
      setSchedules(schedules);
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error fetching user:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  const getSchedulesByUser = async (userId: string) => {
    try {
      const userSchedules = await fetchUserSchedules(userId);
      setSchedules(userSchedules);
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error fetching user:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  }

  const getAllUsers = async () => {
    try {
      const allUsers = await fetchAllUsers();
      setAllUsers(allUsers);
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error fetching user:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  const handleUpdateEvent = async (updatedEvent: Schedule) => {
    try {
      await updateScheduleMutation.mutateAsync(updatedEvent);
      // Update the schedules list with the newly added schedule
      getAllSchedules();
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error updating schedule:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  const handleAddEvent = async (newEvent: Schedule) => {
    try {
      await createScheduleMutation.mutateAsync(newEvent);
      // Update the schedules list with the newly added schedule
      getAllSchedules();
    } catch (error) {
      console.error("Failed to add schedule:", error);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    try {
      await deleteScheduleMutation.mutateAsync(id);
      // Update the schedules list with the newly added schedule
      getAllSchedules();
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error deleting schedule:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  }
  
  const socket = io("http://localhost:4000");
  socket.on("refresh schedules", () => {
    if (!user) {
      navigate("/login");
    } else {
      if (user.role === "admin") {
        getAllSchedules();
        getAllUsers();
      } else if (user.role === "user" && user._id) {
        getSchedulesByUser(user._id);
      }
    }
  });
  
  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      if (user.role === "admin") {
        getAllSchedules();
        getAllUsers();
      } else if (user.role === "user" && user._id) {
        getSchedulesByUser(user._id);
      }
    }
  }, [user]);

  return (
    <QueryClientProvider client={queryClient}>
      <div>
        {user ? (
          <ScheduleGridTemplate
          schedules={schedules}
          allUsers={allUsers}
          user={user}
          onUpdateEvent={handleUpdateEvent}
          onAddEvent={handleAddEvent}
          onDeleteEvent={handleDeleteEvent}
          getUserbyId={getUserById}
        />
        ) : (
        <div className="flex justify-center items-center h-full w-full">
          <div
              className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
              role="status"
            >
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                Loading...
              </span>
          </div>
        </div>
          
        )}
      </div>
    </QueryClientProvider>
  );
};

export default SchedulePage;
