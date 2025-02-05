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
  const formattedDate = format(date, "MM/dd");
  const day = format(date, "E");

  const filteredSchedules = schedules
  .filter(
    (schedule) => format(schedule.start_time, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
  )
  .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime());

  return (
    <div className="p-2 m-0 border-r">
      <Heading level="h3" className="mb-2 text-center font-oswald">
        {day}
      </Heading>
      <Heading level="h3" className="mb-2 pb-2 text-center font-semibold border-b font-oswald">
        {formattedDate}
      </Heading>
      
      {filteredSchedules.length > 0 ? (
        filteredSchedules.map((schedule) => (
          <Dialog key={schedule._id}>
            <DialogTrigger asChild>
              <div onClick={() => setSelectedEvent(schedule)} className="cursor-pointer">
                <WeekEventCard
                  schedule={schedule}
                  onUpdateEvent={onUpdateEvent}
                  onDeleteEvent={onDeleteEvent}
                  allUsers={allUsers}
                  user={user}
                />
              </div>
            </DialogTrigger>
            {selectedEvent && (
              <DialogContent>
                <EventDetailsDialog event={selectedEvent} getUserbyId={getUserbyId} onUpdateEvent={onUpdateEvent} onDeleteEvent={onDeleteEvent} user={user} allUsers={allUsers} />
              </DialogContent>
            )}
          </Dialog>
        ))
      ) : (
        <Text className="text-sm text-gray-500 text-center">No Events</Text>
      )}
    </div>
  );
};

export default DayColumn;
