import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import Button from "../atoms/Button";
import { Schedule } from "../../models/schedule.model";
import { User } from "../../models/user.model";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Pencil } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Text from "../atoms/Text";
import { format } from "date-fns";


interface EditEventDialogProps {
  event: Schedule;
  onSave: (updatedEvent: Schedule) => void;
  allUsers: User[];
}

const EditEventDialog: React.FC<EditEventDialogProps> = ({
  event,
  onSave,
  allUsers,
}) => {
  const [editedEvent, setEditedEvent] = useState<Schedule>(event);
  const [isOpen, setIsOpen] = useState(false);
  const [errors, setErrors] = useState({
    title: "",
    description: "",
    location: "",
    participants: "",
    start_time: "",
    end_time: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditedEvent({ ...editedEvent, [name]: value });
  };

  const handleAddParticipant = (participantId: string) => {
    setEditedEvent((prev) => ({
      ...prev,
      participants: prev.participants.includes(participantId)
        ? prev.participants // Prevent duplicates
        : [...prev.participants, participantId],
    }));
  };

  const handleRemoveParticipant = (participantId: string) => {
    setEditedEvent((prev) => ({
      ...prev,
      participants: prev.participants.filter((id) => id !== participantId),
    }));
  };

  const validateForm = () => {
    const newErrors = {
      title: editedEvent.title.trim() ? "" : "Title is required.",
      description: editedEvent.description.trim()
        ? ""
        : "Description is required.",
      location: editedEvent.location.trim() ? "" : "Location is required.",
      participants:
        editedEvent.participants.length > 0
          ? ""
          : "At least one participant is required.",
      start_time: editedEvent.start_time ? "" : "Start time is required.",
      end_time: editedEvent.end_time ? "" : "End time is required.",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const handleSave = () => {
    if (!validateForm()) {
      return; // Prevent submission if validation fails
    }

    onSave(editedEvent);

    setErrors({
      title: "",
      description: "",
      location: "",
      participants: "",
      start_time: "",
      end_time: "",
    });
    setIsOpen(false); // Close the dialog
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setIsOpen(true)}
          variant="ghost"
          className="hover:blue"
        >
          <Pencil className="hover:blue" />
        </Button>
      </DialogTrigger>
      <DialogContent>
      <DialogHeader>
          <DialogTitle className="font-source_sans">Edit Event</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Event Title</Label>
            <Input
              id="title"
              type="text"
              name="title"
              placeholder="Event Title"
              value={editedEvent.title}
              onChange={handleInputChange}
            />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title}</p>
            )}
          </div>

          {/* Start Time */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="start_time" className="font-source_sans">Start Time</Label>
            <Input
              id="start_time"
              type="datetime-local"
              name="start_time"
              value={editedEvent.start_time ? format(new Date(editedEvent.start_time), "yyyy-MM-dd'T'HH:mm") : ""}
              onChange={handleInputChange}
            />
            {errors.start_time && (
              <p className="text-red-500 text-sm">{errors.start_time}</p>
            )}
          </div>

          {/* End Time */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="end_time" className="font-source_sans">End Time</Label>
            <Input
              id="end_time"
              type="datetime-local"
              name="end_time"
              value={editedEvent.end_time ? format(new Date(editedEvent.end_time), "yyyy-MM-dd'T'HH:mm") : ""}
              onChange={handleInputChange}
            />
              {errors.end_time && (
                <p className="text-red-500 text-sm">{errors.end_time}</p>
              )}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Event Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Event Description"
              value={editedEvent.description}
              onChange={handleInputChange}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}
          </div>

          {/* Location */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              type="text"
              name="location"
              placeholder="Location"
              value={editedEvent.location}
              onChange={handleInputChange}
            />
            {errors.location && (
              <p className="text-red-500 text-sm">{errors.location}</p>
            )}
          </div>

          {/* Select Dropdown for Participants */}
          <div className="flex flex-col gap-2">
            <Label>Participants</Label>
            <Select onValueChange={handleAddParticipant}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Add Participant" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Team Members</SelectLabel>
                  {allUsers.length > 0 ? (
                    allUsers.map((user) => (
                      <SelectItem key={user._id} value={user._id}>
                        {user.username}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem disabled value="empty">
                      No participants available
                    </SelectItem>
                  )}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.participants && (
              <Text className="text-red-500 text-sm">{errors.participants}</Text>
            )}

            {/* Display Selected Participants */}
            <div className="flex flex-wrap gap-2 mt-2">
              {editedEvent.participants.map((participantId) => {
                const participant = allUsers.find(
                  (user) => user._id === participantId
                );
                return (
                  <div
                    key={participantId}
                    className="flex items-center gap-1 px-2 py-1 bg-gray-200 rounded"
                  >
                    {participant?.username || "Unknown"}
                    <Button
                      onClick={() => handleRemoveParticipant(participantId)}
                      className="text-red-500 hover:text-red-700"
                      variant={"ghost"}
                    >
                      &times;
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditEventDialog;
