import React from "react";
import Title from "../atoms/Title";
import EventCard from "../molecules/EventCard";

interface Event {
  day: string;
  title: string;
  time: string;
  description: string;
}

interface DayColumnProps {
  day: string;
  events: Event[];
}

const DayColumn: React.FC<DayColumnProps> = ({ day, events }) => {
  return (
    <div className="border p-2">
      <Title level="h3" className="font-bold mb-2">{day}</Title>
      {events.map((event, index) => (
        <EventCard 
          key={index} 
          title={event.title} 
          time={event.time} 
          description={event.description} 
        />
      ))}
    </div>
  );
};

export default DayColumn;
