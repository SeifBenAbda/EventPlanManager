import { Card } from "@/components/ui/card";

// Define the shape of an Event
interface Event {
  day: string;
  title: string;
  time: string;
  attendees: string;
}

// Days of the week
const days: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Example Events
const events: Event[] = [
  { day: "Mon", title: "Kids BJJ Class (3-5y)", time: "9:00 AM", attendees: "8/10" },
  { day: "Tue", title: "Little Tiger", time: "10:00 AM", attendees: "12/12" },
  { day: "Thu", title: "Kids BJJ Class", time: "12:00 PM", attendees: "4/10" },
];

const ScheduleGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-7 gap-0.5 p-4">
      {days.map((day) => (
        <div key={day} className="border p-2">
          <h3 className="font-bold mb-2">{day}</h3>
          {events
            .filter((event) => event.day.startsWith(day))
            .map((event, index) => (
              <Card key={index} className="p-2 bg-blue-50 mb-2 border-l-4 border-blue-500">
                <h4 className="font-semibold">{event.title}</h4>
                <p className="text-sm">{event.time}</p>
                <p className="text-xs">{event.attendees}</p>
              </Card>
            ))}
        </div>
      ))}
    </div>
  );
};

export default ScheduleGrid;
