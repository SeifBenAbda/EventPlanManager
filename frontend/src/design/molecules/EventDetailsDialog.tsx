import { format } from "date-fns";
import { Schedule } from "../../models/schedule.model";
import Text from "../atoms/Text";
import { DialogHeader, DialogTitle} from "@/components/ui/dialog";
import { User } from "@/models/user.model";
import React, { useEffect, useState } from "react";
import EditEventDialog from "./EditEventDialog";
import { Trash } from 'lucide-react';
import Button from "../atoms/Button";

interface EventDetailsDialogProps {
  event: Schedule;
  getUserbyId: (id: string) => Promise<User>;
  user: User;
  onDeleteEvent: (id: string) => void;
  allUsers: User[];
  onUpdateEvent: (updatedEvent: Schedule) => void;
}

const EventDetailsDialog: React.FC<EventDetailsDialogProps> = ({ event, getUserbyId, user, onUpdateEvent, allUsers, onDeleteEvent }) => {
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
        {user.role === 'admin' && (
        <div>
        <EditEventDialog event={event} onSave={onUpdateEvent} allUsers={allUsers} />
        <Button variant="ghost" onClick={() => onDeleteEvent(event._id)}>
            <Trash />
        </Button>
        </div>
        )}
      </div>
    </div>
  );
};

export default EventDetailsDialog;