import React, { useState } from "react";
import { addDays, startOfWeek, subDays } from "date-fns";
import DayColumn from "../molecules/DayColumn";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import GridHeader from "../molecules/GridHeader";

interface WeeklyGridProps {
  schedules: Schedule[];
  allUsers: User[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const WeeklyGrid: React.FC<WeeklyGridProps> = ({ schedules, allUsers, onUpdateEvent, onDeleteEvent, user, getUserbyId }) => {
  const [startDate, setStartDate] = useState<Date>(startOfWeek(new Date(), { weekStartsOn: 0 }));
  const [openPopover, setOpenPopover] = useState<boolean>(false);
  const weekDates = Array.from({ length: 7 }, (_, index) => addDays(startDate, index));

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      // When a date is selected, we calculate the start of the week for that date
      const newStartDate = startOfWeek(date, { weekStartsOn: 0 }); // 0 = Sunday as the start of the week, change to 1 for Monday
      setStartDate(newStartDate);
      setOpenPopover(false);
    }
  };

  return (
    <div className="border rounded-xl h-[80vh] flex flex-col">
      {/* Header - Fixed at the top */}
      <GridHeader
      startDate={startDate}
      setStartDate={setStartDate}
      openPopover={openPopover}
      setOpenPopover={setOpenPopover}
      handleDateChange={handleDateChange}
      schedules={schedules}
      handleTodayClick={() => {
        setStartDate(startOfWeek(new Date(), { weekStartsOn: 0 }));
      }}
      viewType="weekly"
    />
  
      {/* Weekly Schedule Grid - Scrollable */}
      <div className="flex-1 overflow-y-auto bg-white rounded-b-xl">
        <div className="grid grid-cols-7 border-t">
          {weekDates.map((date) => (
            <DayColumn
              key={date.toISOString()}
              date={date}
              allUsers={allUsers}
              schedules={schedules}
              onUpdateEvent={onUpdateEvent}
              onDeleteEvent={onDeleteEvent}
              user={user}
              getUserbyId={getUserbyId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeeklyGrid;
