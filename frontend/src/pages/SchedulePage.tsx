import React from "react";
import ScheduleGrid from "../components/scheduleGrid";

const SchedulePage: React.FC = () => {
  return (
    <div className="flex h-screen">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Schedule Grid */}
        <ScheduleGrid />
      </div>
    </div>
  );
};

export default SchedulePage;
