import React from "react";
import Heading from "../atoms/Heading";
import AddEventDialog from "../molecules/AddEventDialog";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";

interface ScheduleHeaderProps {
  onAddEvent: (newEvent: Schedule) => void;
  allUsers: User[];
  user: User;
  view: "daily" | "weekly" | "monthly"; // ✅ Add "daily" view option
  onViewChange: (view: "daily" | "weekly" | "monthly") => void;
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onAddEvent, allUsers, user, view, onViewChange }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <Heading level="h1" className="text-xl font-oswald font-normal">Schedules</Heading>

      <div className="flex items-center gap-4">
        {/* View Selection Dropdown */}
        <select 
          value={view} 
          onChange={(e) => onViewChange(e.target.value as "daily" | "weekly" | "monthly")} 
          className="p-2 border rounded-lg"
        >
          <option value="daily font-oswald font-normal">Daily View</option>
          <option value="weekly">Weekly View</option>
          <option value="monthly">Monthly View</option>
        </select>

        {/* Admin-Only Add Event Button */}
        {user.role === "admin" && (
          <AddEventDialog onAdd={onAddEvent} allUsers={allUsers} />
        )}
      </div>
    </div>
  );
};

export default ScheduleHeader;
