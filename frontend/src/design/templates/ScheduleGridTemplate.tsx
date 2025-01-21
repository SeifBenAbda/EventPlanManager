import WeeklyGrid from "../organisms/WeeklyGrid";
import { Schedule } from "../../models/schedule.model";
import ScheduleHeader from "../organisms/ScheduleHeader";

interface ScheduleGridTemplateProps {
  initialStartDate: Date; // Starting date for the week
  schedules: Schedule[]; // List of all schedules
  onUpdateEvent: (updatedEvent: Schedule) => void; // Pass to parent
  onAddEvent: (newEvent: Schedule) => void; // Pass to parent
}

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({ initialStartDate, schedules, onUpdateEvent, onAddEvent }) => {

  return (
    <div className="p-6">
      <ScheduleHeader onAddEvent={onAddEvent} />
      <WeeklyGrid initialStartDate={initialStartDate} schedules={schedules} onUpdateEvent={onUpdateEvent} />
    </div>
  );
};

export default ScheduleGridTemplate;