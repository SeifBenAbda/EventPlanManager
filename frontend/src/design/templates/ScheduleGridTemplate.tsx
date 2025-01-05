import React from "react";
import DayColumn from "../organisms/DayColumn";

interface Event {
  day: string;
  title: string;
  time: string;
  description: string;
}

interface ScheduleGridTemplateProps {
  days: string[];
  events: Event[];
}

const ScheduleGridTemplate: React.FC<ScheduleGridTemplateProps> = ({ days, events }) => {
  return (
    <div className="grid grid-cols-7 gap-0.5 p-4">
      {days.map((day) => (
        <DayColumn 
          key={day} 
          day={day} 
          events={events.filter(event => event.day.startsWith(day))} 
        />
      ))}
    </div>
  );
};

export default ScheduleGridTemplate;
