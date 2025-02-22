import { format } from "date-fns";
import Heading from "../atoms/Heading";
import WeekEventCard from "./WeekEventCard.tsx";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Text from "../atoms/Text";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import EventDetailsDialog from "./EventDetailsDialog.tsx";
import { useState } from "react";

interface DayColumnProps {
  date: Date;
  schedules: Schedule[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  allUsers: User[];
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const DayColumn: React.FC<DayColumnProps> = ({ date, schedules, onUpdateEvent, allUsers, onDeleteEvent, user, getUserbyId }) => {
  const [selectedEvent, setSelectedEvent] = useState<Schedule | null>(null);
  const formattedDate = format(date, "dd");
  const day = format(date, "E").toUpperCase();

  const today = format(new Date(), "yyyy-MM-dd");
  const isToday = format(date, "yyyy-MM-dd") === today;

  const filteredSchedules = schedules
    .filter(
      (schedule) => format(schedule.start_time, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
    )
    .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime());

  return (
    <div className="m-0 border-r flex flex-col h-full">
      {/* Fixed Header */}
      <div className="bg-gray-100 sticky top-0 z-10">
        <Heading
          level="h3"
          className={`pt-2 text-center font-source_sans font-bold text-gray-600 text-xs ${isToday ? "text-blue-700" : "text-gray-600"}`}
        >
          {day}
        </Heading>
        <Heading
          level="h3"
          className={`pb-2 text-center font-semibold border-b font-source_sans font-bold text-xl ${
            isToday ? "border-b-4 border-blue-700 text-blue-700" : "text-gray-600"
          }`}
        >
          {formattedDate}
        </Heading>
      </div>

      {/* Scrollable Events List */}
      <div className="flex-1 overflow-y-auto p-2">
        {filteredSchedules.length > 0 ? (
          filteredSchedules.map((schedule) => (
            <Dialog key={schedule._id}>
              <DialogTrigger asChild>
                <div onClick={() => setSelectedEvent(schedule)} className="cursor-pointer">
                  <WeekEventCard schedule={schedule} />
                </div>
              </DialogTrigger>
              {selectedEvent && (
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
          ))
        ) : (
          <Text className="text-sm text-gray-500 text-center">No Events</Text>
        )}
      </div>
    </div>
  );
};

export default DayColumn;
