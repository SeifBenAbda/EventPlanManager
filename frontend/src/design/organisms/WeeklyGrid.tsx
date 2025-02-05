import React, { useState } from "react";
import { addDays, startOfWeek, subDays } from "date-fns";
import DayColumn from "../molecules/DayColumn";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Heading from "../atoms/Heading";
import Button from "../atoms/Button";
import { ChevronRight, ChevronLeft } from "lucide-react"
import { Calendar1 } from 'lucide-react';

interface WeeklyGridProps {
  schedules: Schedule[];
  allUsers : User[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const WeeklyGrid: React.FC<WeeklyGridProps> = ({ schedules, allUsers, onUpdateEvent, onDeleteEvent, user, getUserbyId }) => {
  const [startDate, setStartDate] = useState<Date>(
    startOfWeek(new Date(), { weekStartsOn: 1 })
  );
  const weekDates = Array.from({ length: 7 }, (_, index) => addDays(startDate, index));
  
  return (
    <div className="p-2 border rounded-lg h-max">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b bg-white shadow-sm">
        <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          onClick={() => setStartDate(startOfWeek(new Date(), { weekStartsOn: 1 }))}
        >
          <Calendar1 /> Today
        </Button>
        <Button onClick={() => setStartDate(subDays(startDate, 7))} variant='ghost'>
            <ChevronLeft className="h-5 w-5"/>
        </Button>
        <Button onClick={() => setStartDate(addDays(startDate, 7))} variant='ghost'>
            <ChevronRight className="h-5 w-5"/>
        </Button>
        <Heading level="h2" className="text-lg font-oswald">
          {`${startDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`}
        </Heading>
        </div>
      </div>

      {/* Weekly Schedule Grid */}
      <div className="grid grid-cols-7 border-t">
        {weekDates.map((date) => (
          <DayColumn key={date.toISOString()} date={date} allUsers={allUsers} schedules={schedules} onUpdateEvent={onUpdateEvent} onDeleteEvent={onDeleteEvent} user={user} getUserbyId={getUserbyId}/>
        ))}
      </div>
    </div>
  );
};

export default WeeklyGrid;
