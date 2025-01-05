import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Heading from "../atoms/Heading";
import Text from "../atoms/Text";

interface EventCardProps {
  title: string;
  time: string;
  description: string;
  location?: string;
}

const EventCard: React.FC<EventCardProps> = ({ title, time, description, location }) => {
  return (
    <Card className="border-l-4 border-blue-500 bg-blue-50">
      <CardHeader className="p-2">
        <CardTitle>
          <Heading level="h4" className="font-semibold">
            {title}
          </Heading>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-2">
        <Text className="font-semibold">{time}</Text>
        <Text>{description}</Text>
        {location && <Text className="italic text-gray-600">Location: {location}</Text>}
      </CardContent>
    </Card>
  );
};

export default EventCard;
