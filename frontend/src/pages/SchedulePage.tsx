import React from 'react';
import ScheduleGridTemplate from '../design/templates/ScheduleGridTemplate';

const schedules = [
  {
    _id: "1",
    user_id: "user1",
    title: "Team A vs Team B",
    description: "Quarter Final",
    date: new Date("2025-01-05"),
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
    date: new Date("2025-01-07"),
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
    date: new Date("2025-01-09"),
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
    date: new Date("2025-01-05"),
    start_time: "10:00 AM",
    end_time: "12:00 PM",
    location: "Stadium A",
    created_at: new Date(),
  }
];

const ScheduleGrid: React.FC = () => {
  const initialStartDate = new Date("2025-01-05"); // Example: Start from Sunday

  return <ScheduleGridTemplate initialStartDate={initialStartDate} schedules={schedules} />;
};

export default ScheduleGrid;