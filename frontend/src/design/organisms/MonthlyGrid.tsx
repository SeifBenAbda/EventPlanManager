import React, { useState } from "react";
import { addDays, subDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth} from "date-fns";
import MonthDayBlock from "../molecules/MonthDayBlock";  // Import new MonthDayBlock
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Heading from "../atoms/Heading";
import Button from "../atoms/Button";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface MonthlyGridProps {
  schedules: Schedule[];
  allUsers: User[];
  initialStartDate: Date;
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const MonthlyGrid: React.FC<MonthlyGridProps> = ({
  schedules,
  initialStartDate,
  onUpdateEvent,
  onDeleteEvent,
  user,
  getUserbyId,
  allUsers,
}) => {
  const [startDate, setStartDate] = useState(initialStartDate);
  const startOfMonthDate = startOfMonth(startDate);
  const endOfMonthDate = endOfMonth(startDate);

  // Calculate the grid days by starting from the start of the week of the first day of the month
  const startOfGrid = startOfWeek(startOfMonthDate);
  const endOfGrid = endOfWeek(endOfMonthDate);
  const monthDays = [];
  
  let currentDate = startOfGrid;
  while (currentDate <= endOfGrid) {
    monthDays.push(currentDate);
    currentDate = addDays(currentDate, 1);
  }

  // Weekday labels for the header row
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="p-6 border rounded-lg h-max">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <Heading level="h2" className="text-lg font-oswald">
          {`${startOfMonthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`}
        </Heading>
        <div>
          <Button onClick={() => setStartDate(subDays(startDate, 30))} className="btn-secondary mr-2">
            <ChevronLeft />
          </Button>
          <Button onClick={() => setStartDate(addDays(startDate, 30))} className="btn-secondary mr-2">
            <ChevronRight />
          </Button>
        </div>
      </div>

      {/* Weekly Day Names Row */}
      <div className="grid grid-cols-7 gap-2 text-center font-bold border-t">
        {weekdays.map((day, index) => (
          <div key={index} className="p-2">
            {day}
          </div>
        ))}
      </div>

      {/* Monthly Schedule Grid */}
      <div className="grid grid-cols-7 border-t">
        {monthDays.map((date) => (
          <div
            key={date.toISOString()}
            className={`border p-2 ${isSameMonth(date, startOfMonthDate) ? "" : "opacity-50"}`}
            style={{ minHeight: '8rem' }}
          >
            <MonthDayBlock
              date={date}
              schedules={schedules.filter(
                (schedule) => new Date(schedule.start_time).toDateString() === date.toDateString()
              )}
              onUpdateEvent={onUpdateEvent}
              onDeleteEvent={onDeleteEvent}
              user={user}
              getUserbyId={getUserbyId}
              allUsers={allUsers}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MonthlyGrid;
