import { format } from "date-fns";
import Heading from "../atoms/Heading";
import EventCard from "../molecules/EventCard";
import { Schedule } from "../../models/schedule.model";

interface DayColumnProps {
  date: Date; // Real date object for the column
  schedules: Schedule[]; // List of schedules
}

const DayColumn: React.FC<DayColumnProps> = ({ date, schedules }) => {
  // Format the date for the column header
  const formattedDate = format(date, "E, MMM d"); // Example: "Mon, Jan 8"

  // Filter schedules for the specific column date
  const filteredSchedules = schedules.filter(
    (schedule) => format(schedule.date, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
  );

  return (
    <div className="border p-2">
      <Heading level="h3" className="mb-2">
        {formattedDate}
      </Heading>
      {filteredSchedules.map((schedule) => (
        <EventCard
          key={schedule._id}
          title={schedule.title}
          time={`${schedule.start_time} - ${schedule.end_time}`}
          description={schedule.description}
          location={schedule.location}
        />
      ))}
    </div>
  );
};

export default DayColumn;
