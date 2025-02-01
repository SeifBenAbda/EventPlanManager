// ScheduleHeader.tsx
import React from 'react';
import Heading from "../atoms/Heading";
import AddEventDialog from "../molecules/AddEventDialog";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";

interface ScheduleHeaderProps {
  onAddEvent: (newEvent: Schedule) => void; // Function to handle adding a schedule
  allUsers: User[]; // List of all users
  user: User; // Current user
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onAddEvent, allUsers, user }) => {
  
  return (
    <div className="flex items-center justify-between mb-4">
      <Heading level="h1" className="text-xl font-oswald">
        Schedules
      </Heading>
      {user.role === 'admin' && (
        <AddEventDialog onAdd={onAddEvent} allUsers={allUsers} />
      )}
    </div>
  );
};

export default ScheduleHeader;