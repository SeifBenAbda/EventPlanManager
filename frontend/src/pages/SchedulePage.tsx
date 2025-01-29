import React from "react";
import ScheduleGridTemplate from "../design/templates/ScheduleGridTemplate";
import { startOfWeek } from "date-fns";
import { useState, useEffect } from "react";
import { Schedule } from "../models/schedule.model";
import { User } from "../models/user.model";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/userContext";
import io from "socket.io-client";

const SchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [initialStartDate] = useState<Date>(
    startOfWeek(new Date(), { weekStartsOn: 1 })
  );

  const getAllSchedules = async () => {
    try {
      const response = await fetch("http://localhost:4000/schedules/", {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch schedules: ${response.statusText}`);
      }
      const data = await response.json();
      console.log("Schedules:", data.schedules);
      setSchedules(data.schedules);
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
      const response = await fetch(
        `http://localhost:4000/schedules/user/${userId}`,
        {
          credentials: "include",
        }
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch schedules: ${response.statusText}`);
      }
      const data = await response.json();
      console.log("Schedules:", data.schedules);
      setSchedules(data.schedules);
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
      const response = await fetch("http://localhost:4000/users/", {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.statusText}`);
      }
      const data = await response.json();
      setAllUsers(data.users);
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
      const response = await fetch(
        `http://localhost:4000/schedules/${updatedEvent._id}`,
        {
          credentials: "include",
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedEvent),
        }
      );
      if (!response.ok) {
        throw new Error(`Failed to update schedule: ${response.statusText}`);
      }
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
      console.log("New schedule:", newEvent);
      const response = await fetch("http://localhost:4000/schedules/", {
        credentials: "include",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newEvent),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add schedule");
      }

      // Update the schedules list with the newly added schedule
      getAllSchedules();
    } catch (error) {
      console.error("Failed to add schedule:", error);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:4000/schedules/${id}`, {
        credentials: "include",
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`Failed to delete schedule: ${response.statusText}`);
      }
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
  
  const getUserbyId = async (userId: string): Promise<User> => {
    try {
      const response = await fetch(`http://localhost:4000/users/${userId}`, {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
      }
      const data = await response.json();
      return data.user as User;
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error fetching user:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
      throw error; // Re-throw the error to handle it in the calling function
    }
  };
  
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
    <div>
      {user ? (
        <ScheduleGridTemplate
        initialStartDate={initialStartDate}
        schedules={schedules}
        allUsers={allUsers}
        user={user}
        onUpdateEvent={handleUpdateEvent}
        onAddEvent={handleAddEvent}
        onDeleteEvent={handleDeleteEvent}
        getUserbyId={getUserbyId}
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
  );
};

export default SchedulePage;
