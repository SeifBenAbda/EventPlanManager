// ScheduleHeader.tsx
import React from 'react';
import Heading from "../atoms/Heading";
import AddEventDialog from "../molecules/AddEventDialog";

interface ScheduleHeaderProps {
  onAddSchedule: () => void; // Function to handle adding a schedule
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onAddSchedule }) => {

  
  return (
    <div className="flex items-center justify-between mb-4">
      <Heading level="h1" className="text-xl">
        Schedule
      </Heading>
      <AddEventDialog onAdd={onAddSchedule} />
    </div>
  );
};

export default ScheduleHeader;