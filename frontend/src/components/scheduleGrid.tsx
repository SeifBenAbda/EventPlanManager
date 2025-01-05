import { Card } from "@/components/ui/card";

// Define the shape of an Event
interface Event {
  day: string;
  title: string;
  time: string;
  description: string;
}

// Days of the week
const days: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Example Events
const events: Event[] = [
  { day: "Mon", title: "Team A vs Team B", time: "9:00 AM", description: "Semi Final" },
  { day: "Tue", title: "Team C vs Team D", time: "10:00 AM", description: "Semi Final"},
  { day: "Thu", title: "Team A vs D", time: "12:00 PM", description: "Final"},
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
                <p className="text-sm">{event.description}</p>
              </Card>
            ))}
        </div>
      ))}
    </div>
  );
};

export default ScheduleGrid;
