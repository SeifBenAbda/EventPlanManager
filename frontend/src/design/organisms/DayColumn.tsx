import Heading from "../atoms/Heading";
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
      <Heading level="h3" className="mb-2">
        {day}
      </Heading>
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
