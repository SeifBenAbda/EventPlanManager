import WeeklyGrid from "../organisms/WeeklyGrid";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import ScheduleHeader from "../organisms/ScheduleHeader";
import Header from "../organisms/Header";
import { useState } from "react";
//import DailyGrid from "../organisms/DailyGrid";
import MonthlyGrid from "../organisms/MonthlyGrid";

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

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({
  initialStartDate,
  schedules,
  allUsers,
  onUpdateEvent,
  onAddEvent,
  onDeleteEvent,
  user,
  getUserbyId,
}) => {
  const [view, setView] = useState<"daily" | "weekly" | "monthly">("weekly");

  return (
    <div className="relative">
      <Header />
      <div className="p-6 z-40 relative">
        <ScheduleHeader
          onAddEvent={onAddEvent}
          allUsers={allUsers}
          user={user}
          onViewChange={setView}
          view={view}
        />
        {/* Render the appropriate schedule grid */}

        {view === "daily" ? (
          <WeeklyGrid
            initialStartDate={initialStartDate}
            allUsers={allUsers}
            schedules={schedules}
            onUpdateEvent={onUpdateEvent}
            onDeleteEvent={onDeleteEvent}
            user={user}
            getUserbyId={getUserbyId}
          />
        ) : view === "weekly" ? (
          <WeeklyGrid
            initialStartDate={initialStartDate}
            allUsers={allUsers}
            schedules={schedules}
            onUpdateEvent={onUpdateEvent}
            onDeleteEvent={onDeleteEvent}
            user={user}
            getUserbyId={getUserbyId}
          />
        ) : (
          <MonthlyGrid
            initialStartDate={initialStartDate}
            allUsers={allUsers}
            schedules={schedules}
            onUpdateEvent={onUpdateEvent}
            onDeleteEvent={onDeleteEvent}
            user={user}
            getUserbyId={getUserbyId}
          />
        )}
      </div>
    </div>
  );
};

export default ScheduleGridTemplate;
