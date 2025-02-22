import React, { useState, useMemo } from "react";
import { addDays, subDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, format } from "date-fns";
import MonthDayBlock from "../molecules/MonthDayBlock";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import GridHeader from "../molecules/GridHeader";

interface MonthlyGridProps {
  schedules: Schedule[];
  allUsers: User[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const MonthlyGrid: React.FC<MonthlyGridProps> = ({
  schedules,
  onUpdateEvent,
  onDeleteEvent,
  user,
  getUserbyId,
  allUsers,
}) => {
  const [startDate, setStartDate] = useState(new Date());
  const [openPopover, setOpenPopover] = useState(false);

  const today = format(new Date(), "yyyy-MM-dd");

  const startOfMonthDate = startOfMonth(startDate);
  const endOfMonthDate = endOfMonth(startDate);
  const startOfGrid = startOfWeek(startOfMonthDate);
  const endOfGrid = endOfWeek(endOfMonthDate);

  // ✅ Use `useMemo` to compute `monthDays` only when `startOfGrid` or `endOfGrid` changes
  const monthDays = useMemo(() => {
    let currentDate = startOfGrid;
    const days = [];
    while (currentDate <= endOfGrid) {
      days.push(currentDate);
      currentDate = addDays(currentDate, 1);
    }
    return days;
  }, [startOfGrid, endOfGrid]);

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setStartDate(date);
      setOpenPopover(false); // Close the popover
    }
  };

  // Weekday labels for the header row
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="border rounded-lg h-max">
    <GridHeader
          startDate={startDate}
          setStartDate={setStartDate}
          openPopover={openPopover}
          setOpenPopover={setOpenPopover}
          handleDateChange={handleDateChange}
          schedules={schedules}
          handleTodayClick={() => setStartDate(new Date())}
          viewType="monthly"
        />

      {/* Weekly Day Names Row */}
      <div className="grid grid-cols-7 gap-2 text-center font-source_sans font-bold border-t">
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
            className={`border p-2 ${isSameMonth(date, startOfMonthDate) ? "" : "opacity-50"}
             ${format(date, "yyyy-MM-dd") === today ? "border-2 border-blue-400" : ""}`}
            style={{ minHeight: "8rem" }}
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
