import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Button from "../atoms/Button";
import { Plus } from "lucide-react";
import { Schedule } from "@/models/schedule.model";

const AddEventDialog: React.FC<{ onAdd: (event: any) => void }> = ({ onAdd }) => {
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
        <Button className="btn-primary">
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
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={newEvent.title}
            onChange={handleInputChange}
            className="input"
          />
          <input
            type="datetime-local"
            name="start_time"
            value={new Date(newEvent.start_time).toISOString().slice(0, 16)}
            onChange={handleInputChange}
            className="input"
          />
          <input
            type="datetime-local"
            name="end_time"
            value={new Date(newEvent.end_time).toISOString().slice(0, 16)}
            onChange={handleInputChange}
            className="input"
          />
          <textarea
            name="description"
            placeholder="Event Description"
            value={newEvent.description}
            onChange={handleInputChange}
            className="textarea"
          />
          <Button onClick={handleSubmit} className="btn-primary">
            Add Event
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddEventDialog;
