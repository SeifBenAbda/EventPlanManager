// ScheduleHeader.tsx
import React from 'react';
import Heading from "../atoms/Heading";
import Button from "../atoms/Button";
import { Plus } from 'lucide-react';

interface ScheduleHeaderProps {
  onAddSchedule: () => void; // Function to handle adding a schedule
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onAddSchedule }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <Heading level="h1" className="text-xl">
        Schedule
      </Heading>
      <Button className="btn-primary" onClick={onAddSchedule}>
        <Plus /> Add Schedule
      </Button>
    </div>
  );
};

export default ScheduleHeader;