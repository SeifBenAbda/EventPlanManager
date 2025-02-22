import React, { useState, useEffect, useRef } from "react";
import { format, addDays, isSameDay } from "date-fns";
import { Calendar1, ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";
import Button from "../atoms/Button";
import DayEventCard from "../molecules/DayEventCard";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import EventDetailsDialog from "../molecules/EventDetailsDialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import ExportPDFButton from "../atoms/ExportPDFButton";

const HOURS = Array.from({ length: 24 }, (_, i) => i); // [0, 1, 2, ..., 23]

interface DailyGridProps {
  schedules: Schedule[];
  allUsers: User[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const DailyGrid: React.FC<DailyGridProps> = ({ schedules, onUpdateEvent, allUsers, onDeleteEvent, user, getUserbyId }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedEvent, setSelectedEvent] = useState<Schedule | null>(null);
  const [openPopover, setOpenPopover] = useState<boolean>(false);

  const filteredSchedules = schedules.filter(
    (schedule) => format(schedule.start_time, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
  )

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setOpenPopover(false); // Close the popover
    }
  };

  useEffect(() => {
    // Auto-scroll to current hour
    if (containerRef.current) {
      const now = new Date();
      const hourHeight = 60; // Adjust based on row height
      containerRef.current.scrollTop = now.getHours() * hourHeight;
    }
  }, []);

  return (
    <div className="flex flex-col h-[83vh] w-full bg-gray-100 border rounded-lg select-none">
      {/* HEADER */}
      <div className="flex justify-between items-center p-4 border-b bg-white shadow-sm">
        <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => setSelectedDate(new Date())}
        >
          <Calendar1 /> Today
        </Button>
          <Button variant='ghost' onClick={() => setSelectedDate(addDays(selectedDate, -1))}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button variant='ghost' onClick={() => setSelectedDate(addDays(selectedDate, 1))}>
            <ChevronRight className="h-5 w-5" />
          </Button>
          <Popover open={openPopover} onOpenChange={setOpenPopover}>
            <PopoverTrigger asChild>
              <Button
                variant={"ghost"}
                className="text-xl font-semibold text-gray-700 cursor-pointer hover:text-blue-500 hover:bg-transparent select-none"
              >
                {format(selectedDate, "d MMMM yyyy, EEEE")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
            <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateChange}
                className="rounded-md border shadow-md"
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
        <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" className="p-2 hover:bg-gray-300 rounded-lg ">
                <MoreVertical className="h-5 w-5 bg-transparent" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2 mr-10">
              <ExportPDFButton schedules={schedules} />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* SCROLLABLE GRID */} 
      <div ref={containerRef} className="flex-1 overflow-y-auto relative">
        {HOURS.map((hour) => (
          <div key={hour} className="relative h-16 border-t border-gray-300">
            {/* Hour Label */}
            <div className="absolute left-0 w-16 text-gray-500 text-sm flex items-center justify-end pr-2">
              {String(hour).padStart(2, "0")}
            </div>
            {/* Dotted half-hour line */}
            <div className="absolute top-1/2 left-16 right-0 border-dotted border-t border-gray-300" />
          </div>
        ))}

      {/* EVENTS */}
      <div className="absolute top-0 left-16 right-0">
        {filteredSchedules.map((event) => (
          <Dialog key={event._id}>
            <DialogTrigger asChild>
              <div onClick={() => setSelectedEvent(event)} className="cursor-pointer">
                <DayEventCard key={event._id} event={event} events={filteredSchedules} />
              </div>
            </DialogTrigger>
            {selectedEvent &&  (
              <DialogContent>
                <EventDetailsDialog
                  event={selectedEvent}
                  getUserbyId={getUserbyId}
                  onUpdateEvent={onUpdateEvent}
                  onDeleteEvent={onDeleteEvent}
                  user={user}
                  allUsers={allUsers}
                />
              </DialogContent>
            )}
          </Dialog>
        ))}
      </div>

        {/* CURRENT TIME LINE */}
        <CurrentTimeLine selectedDate={selectedDate} />
      </div>
    </div>
  );
};

/* CURRENT TIME INDICATOR */
const CurrentTimeLine: React.FC<{ selectedDate: Date }> = ({ selectedDate }) => {
  const [timePosition, setTimePosition] = useState(getCurrentTimePosition());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimePosition(getCurrentTimePosition());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const isToday = isSameDay(new Date(), selectedDate);

  if (!isToday) return null; // Hide if not today

  return (
    <div
      className="absolute left-16 right-0 border-t-2 border-red-500 opacity-70"
      style={{ top: `${timePosition}px` }}
    >
      <div className="absolute -left-4 -top-2 w-3 h-3 bg-red-500 rounded-full" />
    </div>
  );
};

/* Calculate the Y-position of the current time */
const getCurrentTimePosition = () => {
  const now = new Date();
  return now.getHours() * 64 + (now.getMinutes() / 60) * 64;
};


export default DailyGrid;
