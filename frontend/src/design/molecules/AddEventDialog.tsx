import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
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
} from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { Schedule } from "@/models/schedule.model";
import { User } from "@/models/user.model";

// Update the props type for AddEventDialog
interface AddEventDialogProps {
  onAdd: (event: Schedule) => void;
  users: User[];
}

const AddEventDialog: React.FC<AddEventDialogProps> = ({ onAdd, users = []}) => {
  const [newEvent, setNewEvent] = useState<Schedule>({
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };

  const handleSubmit = () => {
    onAdd(newEvent);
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
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus /> Add Event
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Event</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="flex flex-col gap-4"
        >
          {/* Title */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Event Title</Label>
            <Input
              id="title"
              type="text"
              name="title"
              placeholder="Event Title"
              value={newEvent.title}
              onChange={handleInputChange}
            />
          </div>

          {/* Start Time */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="start_time">Start Time</Label>
            <Input
              id="start_time"
              type="datetime-local"
              name="start_time"
              value={new Date(newEvent.start_time).toISOString().slice(0, 16)}
              onChange={handleInputChange}
            />
          </div>

          {/* End Time */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="end_time">End Time</Label>
            <Input
              id="end_time"
              type="datetime-local"
              name="end_time"
              value={new Date(newEvent.end_time).toISOString().slice(0, 16)}
              onChange={handleInputChange}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Event Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Event Description"
              value={newEvent.description}
              onChange={handleInputChange}
            />
          </div>

          {/* Location */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              type="text"
              name="location"
              placeholder="Location"
              value={newEvent.location}
              onChange={handleInputChange}
            />
          </div>

          <div className="flex flex-col gap-2">
            {/* Select Dropdown for Participants */}
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Add Participant" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Teamnames</SelectLabel>
                  {users && users.length > 0 ? (
                    users.map((user) => (
                      <SelectItem key={user._id} value={user.username}>
                        {user.username}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem disabled value="empty" >No participants available</SelectItem>
                  )}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          {/* Submit Button */}
          <Button type="submit" className="w-full">
            Add Event
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddEventDialog;
