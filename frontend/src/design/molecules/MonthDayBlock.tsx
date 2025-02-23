import React, { useState } from "react";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import { format } from "date-fns";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog"; // Adjust the dialog import as per your project structure
import EventDetailsDialog from "./EventDetailsDialog"; // Adjust the import if necessary

interface MonthDayBlockProps {
  date: Date;
  schedules: Schedule[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
  getUserbyId: (id: string) => Promise<User>;
  allUsers: User[];
}

const MonthDayBlock: React.FC<MonthDayBlockProps> = ({
  date,
  schedules,
  user,
  getUserbyId,
  onUpdateEvent,
  onDeleteEvent,
  allUsers,
}) => {
  const [selectedEvent, setSelectedEvent] = useState<Schedule | null>(null);

  const today = format(new Date(), "yyyy-MM-dd");
  const isToday = format(date, "yyyy-MM-dd") === today;

  const filteredSchedules = schedules.filter(
    (schedule) => format(schedule.start_time, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
  );

  return (
    <div className="relative flex flex-col items-center justify-between p-2 w-full">
      {/* Date in the top left corner */}
      <div className={`absolute top-0 left-0 p-1 text-center font-source_sans font-bold bg-white rounded-br-lg ${isToday ? "text-blue-700" : "text-gray-600"}`}>
        {format(date, "d")}
      </div>

      <div className="space-y-1 mt-6 w-full">
        {/* Render events for the day */}
        {filteredSchedules.map((schedule) => (
            <Dialog key={schedule._id}>
              <DialogTrigger asChild>
                <div onClick={() => setSelectedEvent(schedule)} className="cursor-pointer">
                  <div className="bg-blue-100 text-xs p-1 rounded-lg shadow-sm w-full hover:bg-blue-200">
                    <p>{schedule.title}</p>
                  </div>
                </div>
              </DialogTrigger>

              {selectedEvent && (
                <DialogContent>
                  <EventDetailsDialog event={selectedEvent} getUserbyId={getUserbyId} onUpdateEvent={onUpdateEvent} onDeleteEvent={onDeleteEvent} user={user} allUsers={allUsers} />
                </DialogContent>
              )}
            </Dialog>
          ))}
      </div>
    </div>
  );
};

export default MonthDayBlock;
