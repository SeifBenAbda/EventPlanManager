import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import Button from "../atoms/Button";
import { Schedule } from "../../models/schedule.model";
  import { User } from "../../models/user.model";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Pencil } from "lucide-react";

interface EditEventDialogProps {
  event: Schedule;
  onSave: (updatedEvent: Schedule) => void;
  users: User[];
}

const EditEventDialog: React.FC<EditEventDialogProps> = ({ event, onSave, users }) => {
  const [editedEvent, setEditedEvent] = useState<Schedule>(event);
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Ensure `start_time` and `end_time` are converted to Date objects if needed
    if (name === "start_time" || name === "end_time") {
      setEditedEvent({ ...editedEvent, [name]: new Date(value).toISOString() });
    } else {
      setEditedEvent({ ...editedEvent, [name]: value });
    }
  };

  const handleSave = () => {
    onSave(editedEvent);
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
          <DialogTitle>Edit Event</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            name="title"
            value={editedEvent.title}
            onChange={handleChange}
            placeholder="Event Title"
          />
          <Input
            name="description"
            value={editedEvent.description}
            onChange={handleChange}
            placeholder="Event Description"
          />
          <Input
            type="datetime-local"
            name="start_time"
            value={new Date(editedEvent.start_time).toISOString().slice(0, 16)}
            onChange={handleChange}
            placeholder="Start Time"
          />
          <Input
            type="datetime-local"
            name="end_time"
            value={new Date(editedEvent.end_time).toISOString().slice(0, 16)}
            onChange={handleChange}
            placeholder="End Time"
          />
          <Input
            name="location"
            value={editedEvent.location || ""}
            onChange={handleChange}
            placeholder="Location"
          />
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditEventDialog;
