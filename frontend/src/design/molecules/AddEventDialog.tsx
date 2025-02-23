import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { Schedule } from "@/models/schedule.model";
import { User } from "@/models/user.model";
import {format} from "date-fns";
import { useToast } from "@/hooks/use-toast"
import { Toaster }  from "@/components/ui/toaster";


interface AddEventDialogProps {
  onAdd: (event: Schedule) => void;
  allUsers: User[];
}

const AddEventDialog: React.FC<AddEventDialogProps> = ({
  onAdd,
  allUsers = [],
}) => {
  const [open, setOpen] = useState(false); // State to manage dialog visibility
  const { toast } = useToast();
  const [newEvent, setNewEvent] = useState<Schedule>({
    _id: "",
    participants: [], // Array of ObjectId strings
    title: "",
    description: "",
    start_time: new Date(),
    end_time: new Date(),
    location: "",
    created_at: new Date(),
    created_by: "",
  });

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
    setNewEvent({ ...newEvent, [name]: value });
  };

  const handleAddParticipant = (participantId: string) => {
    setNewEvent((prev) => ({
      ...prev,
      participants: prev.participants.includes(participantId)
        ? prev.participants // Prevent duplicates
        : [...prev.participants, participantId],
    }));
  };

  const handleRemoveParticipant = (participantId: string) => {
    setNewEvent((prev) => ({
      ...prev,
      participants: prev.participants.filter((id) => id !== participantId),
    }));
  };

  const validateForm = () => {
    const newErrors = {
      title: newEvent.title.trim() ? "" : "Title is required.",
      description: newEvent.description.trim() ? "" : "Description is required.",
      location: newEvent.location.trim() ? "" : "Location is required.",
      participants: newEvent.participants.length > 0 ? "" : "At least one participant is required.",
      start_time: newEvent.start_time ? "" : "Start time is required.",
      end_time: newEvent.end_time ? "" : "End time is required.",
    };
    
      // Ensure end time is not before start time
    if (newEvent.start_time && newEvent.end_time && newEvent.end_time < newEvent.start_time) {
      newErrors.end_time = "End time cannot be earlier than start time.";
    }
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };
  

  const handleSubmit = () => {
    if (!validateForm()) {
      return; // Prevent submission if validation fails
    }

    onAdd(newEvent);
    toast({
      variant: "success",
      title: "Event Added",
      description: `The event "${newEvent.title}" has been successfully added.`,
    });
    // Reset form and errors
    setNewEvent({
      _id: "",
      participants: [],
      title: "",
      description: "",
      start_time: new Date(),
      end_time: new Date(),
      location: "",
      created_at: new Date(),
      created_by: "",
    });

    setErrors({
      title: "",
      description: "",
      location: "",
      participants: "",
      start_time: "",
      end_time: "",
    });

    setOpen(false); // Close the dialog
  };

  return (
    <div>
      <Toaster />
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2 z-40 font-source_sans">
          <Plus /> Add Event
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-source_sans">Add New Event</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="title" className="font-source_sans">Event Title</Label>
            <Input
              id="title"
              type="text"
              name="title"
              placeholder="Event Title"
              value={newEvent.title}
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
              value={newEvent.start_time ? format(new Date(newEvent.start_time), "yyyy-MM-dd'T'HH:mm") : ""}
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
              value={newEvent.end_time ? format(new Date(newEvent.end_time), "yyyy-MM-dd'T'HH:mm") : ""}
              onChange={handleInputChange}
            />
              {errors.end_time && (
                <p className="text-red-500 text-sm">{errors.end_time}</p>
              )}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="description" className="font-source_sans">Event Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Event Description"
              value={newEvent.description}
              onChange={handleInputChange}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description}</p>
            )}
          </div>

          {/* Location */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="location" className="font-source_sans">Location</Label>
            <Input
              id="location"
              type="text"
              name="location"
              placeholder="Location"
              value={newEvent.location}
              onChange={handleInputChange}
            />
            {errors.location && (
              <p className="text-red-500 text-sm">{errors.location}</p>
            )}
          </div>

          {/* Select Dropdown for Participants */}
          <div className="flex flex-col gap-2">
            <Label className="font-source_sans">Participants</Label>
            <Select onValueChange={handleAddParticipant}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Add Participant" />
              </SelectTrigger>
              <SelectContent className="font-source_sans">
                <SelectGroup>
                  <SelectLabel className="font-source_sans">Team Members</SelectLabel>
                  {allUsers.length > 0 ? (
                    allUsers.map((user) => (
                      <SelectItem className="font-source_sans" key={user._id} value={user._id}>
                        {user.username}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem disabled value="empty" className="font-source_sans">
                      No participants available
                    </SelectItem>
                  )}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.participants && (
              <p className="text-red-500 text-sm font-source_sans">{errors.participants}</p>
            )}

            {/* Display Selected Participants */}
            <div className="flex flex-wrap gap-2 mt-2 font-source_sans">
              {newEvent.participants.map((participantId) => {
                const participant = allUsers.find(
                  (user) => user._id === participantId
                );
                return (
                  <div
                    key={participantId}
                    className="flex items-center gap-1 px-2 py-1 bg-gray-200 rounded font-source_sans"
                  >
                    {participant?.username || "Unknown"}
                    <button
                      type="button"
                      onClick={() => handleRemoveParticipant(participantId)}
                      className="text-red-500 hover:text-red-700 font-source_sans"
                    >
                      &times;
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} className="font-source_sans">Add Event</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    </div>
  );
};

export default AddEventDialog;
