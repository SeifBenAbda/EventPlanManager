import { addDays, startOfWeek } from "date-fns";
import DayColumn from "../organisms/DayColumn";
import { Schedule } from "../../models/schedule.model";

interface ScheduleGridTemplateProps {
  startDate: Date; // Starting date for the week
  schedules: Schedule[]; // List of all schedules
}

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({ startDate, schedules }) => {
  // Create an array of dates for the week, starting from startDate
  const weekDates = Array.from({ length: 7 }, (_, index) => addDays(startDate, index));

  return (
    <div className="grid grid-cols-7 gap-0.5 p-4">
      {weekDates.map((date) => (
        <DayColumn key={date.toISOString()} date={date} schedules={schedules} />
      ))}
    </div>
  );
};

export default ScheduleGridTemplate;