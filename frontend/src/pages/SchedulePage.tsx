import React from 'react';
import ScheduleGridTemplate from '../design/templates/ScheduleGridTemplate';
import { startOfWeek } from "date-fns";

const schedules = [
  {
    _id: "1",
    user_id: "user1",
    title: "Team A vs Team B",
    description: "Quarter Final",
    date: new Date("2025-01-15"),
    start_time: "10:00 AM",
    end_time: "12:00 PM",
    location: "Stadium A",
    created_at: new Date(),
  },
  {
    _id: "2",
    user_id: "user2",
    title: "Team C vs Team D",
    description: "Semi Final",
    date: new Date("2025-01-17"),
    start_time: "10:00 AM",
    end_time: "12:00 PM",
    location: "Stadium B",
    created_at: new Date(),
  },
  {
    _id: "3",
    user_id: "user1",
    title: "Team A vs D",
    description: "Final",
    date: new Date("2025-01-20"),
    start_time: "12:00 PM",
    end_time: "02:00 PM",
    location: undefined,
    created_at: new Date(),
  },
  {
    _id: "4",
    user_id: "user1",
    title: "Team B vs Team C",
    description: "Quarter Final",
    date: new Date("2025-01-16"),
    start_time: "10:00 AM",
    end_time: "12:00 PM",
    location: "Stadium A",
    created_at: new Date(),
  }
];

// Utility function to calculate the week start (Monday) of the first event
const getWeekStartDate = (events: typeof schedules) => {
  if (events.length === 0) return startOfWeek(new Date(), { weekStartsOn: 1 }); // Handle empty schedules
  const firstEventDate = events.reduce(
    (earliest, event) => (event.date < earliest ? event.date : earliest),
    events[0].date // Start with the first event's date
  );
  return startOfWeek(firstEventDate, { weekStartsOn: 1 }); // Monday as the start of the week
};

const ScheduleGrid: React.FC = () => {
  const initialStartDate = getWeekStartDate(schedules);
  console.log("initial Date: " + initialStartDate);

  return <ScheduleGridTemplate initialStartDate={initialStartDate} schedules={schedules} />;
};

export default ScheduleGrid;