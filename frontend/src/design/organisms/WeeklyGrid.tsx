import React, { useState } from "react";
import { addDays, subDays } from "date-fns";
import DayColumn from "../molecules/DayColumn";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Heading from "../atoms/Heading";
import Button from "../atoms/Button";
import { ChevronRight, ChevronLeft } from "lucide-react"

interface WeeklyGridProps {
  schedules: Schedule[];
  allUsers : User[];
  initialStartDate: Date;
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const WeeklyGrid: React.FC<WeeklyGridProps> = ({ schedules, allUsers, initialStartDate, onUpdateEvent, onDeleteEvent, user, getUserbyId }) => {
  const [startDate, setStartDate] = useState(initialStartDate);
  console.log("weekly grid:" + initialStartDate);  
  const weekDates = Array.from({ length: 7 }, (_, index) => addDays(startDate, index));
  
  return (
    <div className="p-6 border rounded-lg h-max">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <Heading level="h2" className="text-lg font-oswald">
          {`${startDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`}
        </Heading>
        <div>
        <Button onClick={() => setStartDate(subDays(startDate, 7))} className="btn-secondary mr-2">
            <ChevronLeft />
        </Button>
        <Button onClick={() => setStartDate(addDays(startDate, 7))} className="btn-secondary mr-2">
            <ChevronRight />
        </Button>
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
