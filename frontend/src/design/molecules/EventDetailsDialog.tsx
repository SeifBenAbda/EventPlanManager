import { format } from "date-fns";
import { Schedule } from "../../models/schedule.model";
import Text from "../atoms/Text";
import { DialogHeader, DialogTitle} from "@/components/ui/dialog";
import { User } from "@/models/user.model";
import React, { useEffect, useState } from "react";
import EditEventDialog from "./EditEventDialog";
import { Trash } from 'lucide-react';
import Button from "../atoms/Button";
import { useToast } from "@/hooks/use-toast"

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
  const { toast } = useToast();

  const handleDeleteEvent = async (id: string) => {
    try {
      await onDeleteEvent(id);
      toast({
        variant: "success",
        title: "Event Deleted",
        description: `The event "${event.title}" has been successfully deleted.`,
      });
    } catch (error) {
      console.error("Error deleting event:", error);
      toast({
        variant: "destructive",
        title: "Event Deleted",
        description: `The event "${event.title}" has been successfully deleted.`,
      });
      console.error("Error deleting event:", error);
    }
  }

  const handleUpdateEvent = async (updatedEvent: Schedule) => {
    try {
      await onUpdateEvent(updatedEvent);
      toast({
        variant: "success",
        title: "Event Updated",
        description: `The event "${updatedEvent.title}" has been successfully updated.`,
      });
    } catch (error) {
      console.error("Error updating event:", error);
      toast({
        variant: "destructive",
        title: "Event Update Failed",
        description: `Failed to update the event "${updatedEvent.title}".`,
      });
      console.error("Error updating event:", error);
    }
  }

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
  
        {/* Participants Inline Display */}
        <div>
          <Text className="font-semibold mb-3">Participants:</Text>
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-gray-700">
            {participantNames.length > 0 ? (
              participantNames.map((name, index) => (
                <span key={index} className="bg-gray-200 px-2 py-1 rounded-md text-sm">
                  {name}
                </span>
              ))
            ) : (
              <Text className="text-sm text-gray-500">No participants</Text>
            )}
          </div>
        </div>
  
        {user.role === 'admin' && (
          <div className="flex items-center space-x-2">
            <EditEventDialog event={event} onSave={handleUpdateEvent} allUsers={allUsers} />
            <Button variant="ghost" onClick={() => handleDeleteEvent(event._id)}>
              <Trash />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetailsDialog;