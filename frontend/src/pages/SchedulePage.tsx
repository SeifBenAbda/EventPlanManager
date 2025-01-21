import React from 'react';
import ScheduleGridTemplate from '../design/templates/ScheduleGridTemplate';
import { startOfWeek } from "date-fns";
import { useState, useEffect } from 'react';
import { User } from '../models/user.model';
import { Schedule } from '../models/schedule.model';
import { useNavigate } from 'react-router-dom';
import { format } from "date-fns";


//mock data
const mockSchedules: Schedule[] = [
  {
    _id: "678a4a11e4b86137b07da098",
    participants: ["6752cfa13e3dd6ae1cc756ec", "789abcd123efgh456ijkl789"], // User IDs
    title: "Team Meeting",
    description: "Monthly team sync-up to discuss project progress and next steps.",
    start_time: new Date("2025-02-01T10:00:00.000Z"),
    end_time: new Date("2025-02-01T11:30:00.000Z"),
    location: "Conference Room A",
    created_at: new Date("2025-01-17T12:16:17.413Z"),
    created_by: "6752cfa13e3dd6ae1cc756ec",
  },
  {
    _id: "123abc456def789ghi012jkl",
    participants: ["123abc456def789ghi012jkl", "987zyx654wvu321tsr098qpo"],
    title: "Product Launch Event",
    description: "A big event to launch our new product line with press and stakeholders.",
    start_time: new Date("2025-03-15T14:00:00.000Z"),
    end_time: new Date("2025-03-15T18:00:00.000Z"),
    location: "Main Auditorium",
    created_at: new Date("2025-01-18T09:00:00.000Z"),
    created_by: "123abc456def789ghi012jkl",
  },
  {
    _id: "890qwe567rty234uio456pas",
    participants: ["6752cfa13e3dd6ae1cc756ec"],
    title: "1:1 Mentorship Session",
    description: "Individual session with a mentor to discuss career growth.",
    start_time: new Date("2025-01-22T09:00:00.000Z"),
    end_time: new Date("2025-01-22T10:00:00.000Z"),
    location: "Zoom (link in calendar invite)",
    created_at: new Date("2025-01-18T10:30:00.000Z"),
    created_by: "6752cfa13e3dd6ae1cc756ec",
  },
];

const SchedulePage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User>({
    _id: "",
    username: "",
    role: "",
    created_at : new Date(),
  });
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  //const [schedules, setSchedules] = useState<Schedule[]>(mockSchedules);


  const getWeekStartDate = (events: typeof schedules) => {
    if (events.length === 0) return startOfWeek(new Date(), { weekStartsOn: 1 }); // Handle empty schedules
    const firstEventDate = events.reduce(
      (earliest, event) => (format(event.start_time, "yyyy-MM-dd") < earliest ? format(event.start_time, "yyyy-MM-dd") : earliest),
      format(events[0].start_time, "yyyy-MM-dd") // Start with the first event's date
    );
    return startOfWeek(firstEventDate, { weekStartsOn: 1 }); // Monday as the start of the week
  };
  const initialStartDate = getWeekStartDate(schedules);

  const getAllSchedules = async () => {
    try {
      const response = await fetch("http://localhost:4000/schedules/");
      if (!response.ok) {
        throw new Error(`Failed to fetch schedules: ${response.statusText}`);
      }
      const data = await response.json();
      setSchedules(data.schedules);
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error fetching user:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  const getUser = async () => {
    //const userId = localStorage.getItem("uid");
    const userId = "6752cfa13e3dd6ae1cc756ec";
    if (!userId) {
      setUser({ _id: "", username: "guest", role: "guest", created_at: new Date() });
      return;
    }
  
    try {
      const response = await fetch(`http://localhost:4000/users/${userId}`);
      if (response.status === 401) {
        localStorage.clear();
        //navigate("/login");
        return;
      }
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.statusText}`);
      }
      const data = await response.json();
      setUser(data);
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
      const response = await fetch(`http://localhost:4000/schedules/${updatedEvent._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedEvent),
      });
      if (!response.ok) {
        throw new Error(`Failed to update schedule: ${response.statusText}`);
      }
      const updatedSchedule = await response.json();
      setSchedules((prevSchedules) =>
        prevSchedules.map((schedule) =>
          schedule._id === updatedSchedule._id ? updatedSchedule : schedule
        )
      );
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error updating schedule:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  }

  const handleAddEvent = async (newEvent: Schedule) => {
    try {
      console.log("New schedule:", newEvent);
      const response = await fetch("http://localhost:4000/schedules/", {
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

  useEffect(() => {
    getUser();
  }, []);
  
  useEffect(() => {
    if (user.role === "admin") {
      getAllSchedules();
    } else if (user.role === "participant" && user._id) {
      fetch("http://localhost:4000/schedules/user/" + user._id)
        .then((res) => res.json())
        .then((data) => setSchedules(data.schedules))
        .catch((error) => console.log(error.message));
    }
  }, [user]);

  return <ScheduleGridTemplate 
          initialStartDate={initialStartDate} 
          schedules={schedules}
          onUpdateEvent={handleUpdateEvent} 
          onAddEvent={handleAddEvent}
          />;
};

export default SchedulePage;