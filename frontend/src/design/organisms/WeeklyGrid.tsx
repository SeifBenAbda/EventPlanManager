import React, { useState } from "react";
import { addDays, startOfWeek, subDays } from "date-fns";
import DayColumn from "../molecules/DayColumn";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Button from "../atoms/Button";
import { ChevronRight, ChevronLeft, Calendar1, MoreVertical } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import ExportPDFButton from "../atoms/ExportPDFButton";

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
    <div className="p-4 border rounded-xl shadow-lg bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b bg-white shadow-sm rounded-t-xl">
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => setStartDate(startOfWeek(new Date(), { weekStartsOn: 0 }))}>
            <Calendar1 className="text-gray-600" /> Today
          </Button>
          <Button onClick={() => setStartDate(subDays(startDate, 7))} variant="ghost" className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg">
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </Button>
          <Button onClick={() => setStartDate(addDays(startDate, 7))} variant="ghost" className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg">
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </Button>
          <Popover open={openPopover} onOpenChange={setOpenPopover}>
            <PopoverTrigger asChild>
              <Button
                variant={"ghost"}
                className="text-xl font-semibold text-gray-700 cursor-pointer hover:text-blue-500 hover:bg-transparent"
              >
                {`${startDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                selected={startDate} // Only select one date
                onSelect={handleDateChange} // Handle single date selection
                className="rounded-md border shadow-md"
                mode="single" // Mode single to only select one date at a time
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

      {/* Weekly Schedule Grid */}
      <div className="grid grid-cols-7 border-t bg-white rounded-b-xl">
        {weekDates.map((date) => (
          <DayColumn key={date.toISOString()} date={date} allUsers={allUsers} schedules={schedules} onUpdateEvent={onUpdateEvent} onDeleteEvent={onDeleteEvent} user={user} getUserbyId={getUserbyId} />
        ))}
      </div>
    </div>
  );
};

export default WeeklyGrid;
