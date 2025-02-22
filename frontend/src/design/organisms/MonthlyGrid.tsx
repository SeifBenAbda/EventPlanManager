import React, { useState, useMemo } from "react";
import { addDays, subDays, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, format } from "date-fns";
import MonthDayBlock from "../molecules/MonthDayBlock";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Button from "../atoms/Button";
import { ChevronRight, ChevronLeft, Calendar1, MoreVertical } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MonthPicker } from "@/components/ui/monthpicker";
import ExportPDFButton from "../atoms/ExportPDFButton";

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

  // Weekday labels for the header row
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="p-2 border rounded-lg h-max">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => setStartDate(new Date())}>
            <Calendar1 /> Today
          </Button>
          <Button onClick={() => setStartDate(subDays(startDate, 30))} variant="ghost">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button onClick={() => setStartDate(addDays(startDate, 30))} variant="ghost">
            <ChevronRight className="h-5 w-5" />
          </Button>
          <Popover open={openPopover} onOpenChange={setOpenPopover}>
            <PopoverTrigger asChild>
              <Button
                variant={"ghost"}
                className="text-xl font-semibold text-gray-700 cursor-pointer hover:text-blue-500 hover:bg-transparent"
              >
                {`${startOfMonthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <MonthPicker
                selectedMonth={startDate}
                onMonthSelect={(date) => {
                  if (date) {
                    setStartDate(date);
                    setOpenPopover(false); // Close the popover
                  }
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" className="p-2 hover:bg-gray-300 rounded-lg">
                <MoreVertical className="h-5 w-5 bg-transparent" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2 mr-10">
              <ExportPDFButton schedules={schedules} />
            </PopoverContent>
          </Popover>
        </div>
      </div>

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
