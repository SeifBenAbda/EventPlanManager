import WeeklyGrid from "../organisms/WeeklyGrid";
import { Schedule } from "../../models/schedule.model";
import ScheduleHeader from "../organisms/ScheduleHeader";

interface ScheduleGridTemplateProps {
  initialStartDate: Date; // Starting date for the week
  schedules: Schedule[]; // List of all schedules
}

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({ initialStartDate, schedules }) => {
  const handleAddSchedule = () => {
    console.log("Add Schedule");
  };

  return (
    <div className="p-6">
      <ScheduleHeader onAddSchedule={handleAddSchedule} />
      <WeeklyGrid initialStartDate={initialStartDate} schedules={schedules} />
    </div>
  );
};

export default ScheduleGridTemplate;