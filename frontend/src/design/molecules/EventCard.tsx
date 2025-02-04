import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import Heading from "../atoms/Heading";
import Text from "../atoms/Text";
import EditEventDialog from "./EditEventDialog";
import { format } from "date-fns";
import { Trash } from 'lucide-react';
import Button from "../atoms/Button";

interface EventCardProps {
  schedule: Schedule;
  allUsers: User[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
  onDeleteEvent: (id: string) => void;
  user: User;
}

const EventCard: React.FC<EventCardProps> = ({ schedule, onUpdateEvent, allUsers, onDeleteEvent, user }) => {
  const { title, start_time, end_time, description, location } = schedule;

  // const startTimeDate = new Date(start_time);
  const endTimeDate = new Date(end_time);

  // Format the time dynamically
  const formattedStartTime = format(start_time, "HH:mm");
  const formattedEndTime = format(end_time, "HH:mm");
  const time = `${formattedStartTime} - ${formattedEndTime}`;

  const isPastEvent = endTimeDate < new Date();
  console.log("start_time: " + endTimeDate);
  console.log("new Date(): " + new Date());

  return (
    <Card className={`border-l-4 ${isPastEvent ? 'border-gray-500 bg-gray-50' : 'border-blue-500 bg-blue-50'} mt-2`}>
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
        {user.role === 'admin' && (
        <div>
        <EditEventDialog event={schedule} onSave={onUpdateEvent} allUsers={allUsers} />
        <Button variant="ghost" onClick={() => onDeleteEvent(schedule._id)}>
            <Trash />
        </Button>
        </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EventCard;
