import React from "react";
import { Card } from "@/components/ui/card";
import Title from "../atoms/Title";
import Text from "../atoms/Text";

interface EventCardProps {
  title: string;
  time: string;
  description: string;
}

const EventCard: React.FC<EventCardProps> = ({ title, time, description }) => {
  return (
    <Card className="p-2 bg-blue-50 mb-2 border-l-4 border-blue-500">
      <Title level="h4" className="font-semibold">{title}</Title>
      <Text className="text-sm">{time}</Text>
      <Text className="text-sm">{description}</Text>
    </Card>
  );
};

export default EventCard;
