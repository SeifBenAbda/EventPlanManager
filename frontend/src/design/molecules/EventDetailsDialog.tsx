import { format } from "date-fns";
import { Schedule } from "../../models/schedule.model";
import Text from "../atoms/Text";
import { DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import Button from "../atoms/Button";
import { User } from "@/models/user.model";
import React, { useEffect, useState } from "react";

interface EventDetailsDialogProps {
  event: Schedule;
  getUserbyId: (id: string) => Promise<User>;
}

const EventDetailsDialog: React.FC<EventDetailsDialogProps> = ({ event, getUserbyId }) => {
  const [participantNames, setParticipantNames] = useState<string[]>([]);

  useEffect(() => {
    const fetchParticipantNames = async () => {
      const names = await Promise.all(
        event.participants.map(async (participantId) => {
          try {
            const user = await getUserbyId(participantId);
            return user.username;
          } catch (error) {
            console.error(`Error fetching user with ID ${participantId}:`, error);
            return "Unknown User";
          }
        })
      );
      setParticipantNames(names);
    };

    fetchParticipantNames();
  }, [event.participants, getUserbyId]);

  return (
    <div className="p-4">
      <DialogHeader>
        <DialogTitle>{event.title}</DialogTitle>
      </DialogHeader>

      <div className="space-y-2">
        <Text className="text-gray-600">{event.description}</Text>
        <Text>
          <strong>Date:</strong> {format(new Date(event.start_time), "PPP")}
        </Text>
        <Text>
          <strong>Time:</strong> {format(new Date(event.start_time), "p")} - {format(new Date(event.end_time), "p")}
        </Text>
        <Text>
          <strong>Location:</strong> {event.location || "Not specified"}
        </Text>
        <div>
          <Text className="font-semibold">Participants:</Text>
          <ul className="list-disc pl-5 text-gray-700">
            {participantNames.length > 0 ? (
              participantNames.map((name, index) => <li key={index}>{name}</li>)
            ) : (
              <Text className="text-sm text-gray-500">No participants</Text>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsDialog;