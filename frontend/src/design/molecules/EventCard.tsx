import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Heading from "../atoms/Heading";
import Text from "../atoms/Text";
import EditEventDialog from "./EditEventDialog";
import { format } from "date-fns";

interface EventCardProps {
  schedule: Schedule;
  onUpdateEvent: (updatedEvent: Schedule) => void;
  users: User[];
}

const EventCard: React.FC<EventCardProps> = ({ schedule, onUpdateEvent, users }) => {
  const { title, start_time, end_time, description, location } = schedule;

  // Format the time dynamically
  const formattedStartTime = format(start_time, "HH:mm");
  const formattedEndTime = format(end_time, "HH:mm");
  const time = `${formattedStartTime} - ${formattedEndTime}`;

  return (
    <Card className="border-l-4 border-blue-500 bg-blue-50 mt-2">
      <CardHeader className="p-2">
        <CardTitle>
          <Heading level="h4" className="font-semibold">
            {title}
          </Heading>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-2 space-y-2">
        <Text className="font-semibold">{time}</Text>
        <Text>{description}</Text>
        {location && <Text className="italic text-gray-600">Location: {location}</Text>}
        <EditEventDialog event={schedule} onSave={onUpdateEvent} users={users} />
      </CardContent>
    </Card>
  );
};

export default EventCard;
