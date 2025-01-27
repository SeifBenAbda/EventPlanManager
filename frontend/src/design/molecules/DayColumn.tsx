import { format } from "date-fns";
import Heading from "../atoms/Heading";
import EventCard from "./EventCard";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Text from "../atoms/Text";


interface DayColumnProps {
  date: Date; // Real date object for the column
  schedules: Schedule[]; // List of schedules
  onUpdateEvent: (updatedEvent: Schedule) => void; // Pass to parent
  onDeleteEvent: (id: string) => void;
  allUsers: User[];
  user: User;
}

const DayColumn: React.FC<DayColumnProps> = ({ date, schedules, onUpdateEvent, allUsers, onDeleteEvent, user }) => {
  // Format the date for the column header
  const formattedDate = format(date, "MM/dd"); // Example: "Mon, Jan 8"
  const day = format(date, "E"); // Example: "Mon"

  // Filter schedules for the specific column date
  const filteredSchedules = schedules.filter(
    (schedule) => format(schedule.start_time, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
  );

  return (
    <div className="p-2 m-0 border-r">
      <Heading level="h3" className="mb-2 text-center ">
        {day}
      </Heading>
      <Heading level="h3" className="mb-2 pb-2 text-center font-semibold border-b">
        {formattedDate}
      </Heading>
      {filteredSchedules.length > 0 ? (
        filteredSchedules.map((schedule) => (
          <EventCard
            key={schedule._id}
            schedule={schedule}
            onUpdateEvent={onUpdateEvent}
            onDeleteEvent={onDeleteEvent}
            allUsers={allUsers}
            user={user}
          />
      ))
      ) : ( 
        <Text className="text-sm text-gray-500 text-center">No Events</Text> )
    }
    </div>
  );
};

export default DayColumn;
