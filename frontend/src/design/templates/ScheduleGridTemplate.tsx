import WeeklyGrid from "../organisms/WeeklyGrid";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import ScheduleHeader from "../organisms/ScheduleHeader";
import Header from "../organisms/Header";

interface ScheduleGridTemplateProps {
  initialStartDate: Date; // Starting date for the week
  schedules: Schedule[]; // List of all schedules
  onUpdateEvent: (updatedEvent: Schedule) => void; // Pass to parent
  onAddEvent: (newEvent: Schedule) => void; // Pass to parent
  onDeleteEvent: (id: string) => void; // Pass to parent
  allUsers: User[];
  user: User;
  getUserbyId: (id: string) => Promise<User>;
}

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({ initialStartDate, schedules, allUsers, onUpdateEvent, onAddEvent, onDeleteEvent, user, getUserbyId }) => {
  return (
    <div className="p-6">
      <ScheduleHeader onAddEvent={onAddEvent} allUsers={allUsers} user={user}/>
      <WeeklyGrid initialStartDate={initialStartDate} allUsers={allUsers} schedules={schedules} onUpdateEvent={onUpdateEvent} onDeleteEvent={onDeleteEvent} user={user} getUserbyId={getUserbyId}/>
    </div>
  );
};

export default ScheduleGridTemplate;