import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Button from "../atoms/Button";
import { Plus } from "lucide-react";

const AddEventDialog: React.FC<{ onAdd: (event: any) => void }> = ({ onAdd }) => {
  const [formState, setFormState] = useState({
    title: "",
    date: "",
    start_time: "",
    end_time: "",
    description: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = () => {
    onAdd(formState);
    setFormState({
      title: "",
      date: "",
      start_time: "",
      end_time: "",
      description: "",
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
            value={formState.title}
            onChange={handleInputChange}
            className="input"
          />
          <input
            type="date"
            name="date"
            value={formState.date}
            onChange={handleInputChange}
            className="input"
          />
          <input
            type="time"
            name="start_time"
            value={formState.start_time}
            onChange={handleInputChange}
            className="input"
          />
          <input
            type="time"
            name="end_time"
            value={formState.end_time}
            onChange={handleInputChange}
            className="input"
          />
          <textarea
            name="description"
            placeholder="Event Description"
            value={formState.description}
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
