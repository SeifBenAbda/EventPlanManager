import React from "react";
import ScheduleGridTemplate from "../design/templates/ScheduleGridTemplate";

const days: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const events = [
  { day: "Mon", title: "Team A vs Team B", time: "9:00 AM", description: "Semi Final" },
  { day: "Tue", title: "Team C vs Team D", time: "10:00 AM", description: "Semi Final" },
  { day: "Thu", title: "Team A vs D", time: "12:00 PM", description: "Final" },
];

const ScheduleGrid: React.FC = () => {
  return <ScheduleGridTemplate days={days} events={events} />;
};

export default ScheduleGrid;
