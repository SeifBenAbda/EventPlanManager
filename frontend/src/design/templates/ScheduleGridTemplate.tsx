import WeeklyGrid from "../organisms/WeeklyGrid";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import ScheduleHeader from "../organisms/ScheduleHeader";

interface ScheduleGridTemplateProps {
  initialStartDate: Date; // Starting date for the week
  schedules: Schedule[]; // List of all schedules
  onUpdateEvent: (updatedEvent: Schedule) => void; // Pass to parent
  onAddEvent: (newEvent: Schedule) => void; // Pass to parent
  users: User[];
}

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({ initialStartDate, schedules, users, onUpdateEvent, onAddEvent }) => {
  return (
    <div className="p-6">
      <ScheduleHeader onAddEvent={onAddEvent} users={users} />
      <WeeklyGrid initialStartDate={initialStartDate} users={users}  schedules={schedules} onUpdateEvent={onUpdateEvent} />
    </div>
  );
};

export default ScheduleGridTemplate;