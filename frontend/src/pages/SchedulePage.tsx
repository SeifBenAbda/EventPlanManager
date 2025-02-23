import React from "react";
import ScheduleGridTemplate from "../design/templates/ScheduleGridTemplate";
import { Schedule } from "../models/schedule.model";
import { User } from "../models/user.model";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/userContext";
import { getUserById } from "@/services/userService";
import { useDeleteSchedule, useUpdateSchedule, useCreateSchedule, useSchedules, useSchedulesPerUser } from "@/hooks/useSchedule";
import useUsers from "@/hooks/useUsers";
import io from "socket.io-client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const SchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = new QueryClient();
  const { user } = useUser();

  const { data: allUsers, refetch: refetchAllUsers } = useUsers();
  const { data: allSchedules, refetch: refetchAllSchedules } = useSchedules();
  const { data: userSchedules, refetch: refetchUserSchedules } = useSchedulesPerUser(user as User);
  const createScheduleMutation = useCreateSchedule();
  const updateScheduleMutation = useUpdateSchedule();
  const deleteScheduleMutation = useDeleteSchedule();

  const handleGetSchedules = () => {
    if (user) {
      if (user.role === "admin" && allSchedules) {
        return allSchedules.schedules;
      } else if (user.role === "user" && userSchedules) {
        return userSchedules.schedules;
      }
    }
    return [];
  };

  const handleUpdateEvent = async (updatedEvent: Schedule) => {
    try {
      await updateScheduleMutation.mutateAsync(updatedEvent);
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
    } catch (error) {
      console.error("Failed to add schedule:", error);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    try {
      await deleteScheduleMutation.mutateAsync(id);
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
      const refetch = user.role === "admin" ? [refetchAllSchedules, refetchAllUsers] : [refetchUserSchedules];
      refetch.forEach(fn => fn());
    }
  });

  return (
    <QueryClientProvider client={queryClient}>
      <div>
        {user ? (
          <ScheduleGridTemplate
          schedules={handleGetSchedules()}
          allUsers={allUsers?.users || []}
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
