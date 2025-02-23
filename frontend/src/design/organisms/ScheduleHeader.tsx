import React from "react";
import Heading from "../atoms/Heading";
import AddEventDialog from "../molecules/AddEventDialog";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import  ViewSelect from "../molecules/ViewChoiceDropDown";

interface ScheduleHeaderProps {
  onAddEvent: (newEvent: Schedule) => void;
  allUsers: User[];
  user: User;
  view : string;
  onViewChange: (view: string) => void;
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onAddEvent, allUsers, user, view, onViewChange }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <Heading level="h1" className="text-xl font-source_sans font-bold">Schedules</Heading>

      <div className="flex items-center gap-4">
        {/* View Selection Dropdown */}
        <ViewSelect value={view} onChange={onViewChange} />

        {/* Admin-Only Add Event Button */}
        {user.role === "admin" && (
          <AddEventDialog onAdd={onAddEvent} allUsers={allUsers} />
        )}
      </div>
    </div>
  );
};

export default ScheduleHeader;
