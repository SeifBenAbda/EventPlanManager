// ScheduleHeader.tsx
import React from 'react';
import Heading from "../atoms/Heading";
import AddEventDialog from "../molecules/AddEventDialog";
import { Schedule } from "../../models/schedule.model";

interface ScheduleHeaderProps {
  onAddEvent: (newEvent: Schedule) => void; // Function to handle adding a schedule
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onAddEvent }) => {

  
  return (
    <div className="flex items-center justify-between mb-4">
      <Heading level="h1" className="text-xl">
        Schedule
      </Heading>
      <AddEventDialog onAdd={onAddEvent} />
    </div>
  );
};

export default ScheduleHeader;