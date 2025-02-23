import { useState } from 'react';
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"
import { createTicket } from "@/services/ticketService";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

interface CreateTicketDialogProps {
    onCreateEvent: () => void;
}

export const CreateTicketDialog: React.FC<CreateTicketDialogProps> = ({ onCreateEvent }) => {
    const [newTicketTitle, setNewTicketTitle] = useState('');
    const [newTicketDescription, setNewTicketDescription] = useState('');
    const { toast } = useToast();
    const createTicketBtnStyle = `
        bg-customblue 
        text-whiteSecond 
        hover:bg-whiteSecond 
        hover:text-customblue 
        border 
        border-customblue 
        rounded-md 
        font-source_sans 
        text-sm 
        p-2 
        pl-2 
        pr-2
        h-10
        text-base
    `;
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className={createTicketBtnStyle}>Create a new ticket</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>New Ticket</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Title
                        </Label>
                        <Input onChange={(e) => setNewTicketTitle(e.target.value)} id="name" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">
                            Description
                        </Label>
                        <Textarea onChange={(e) => setNewTicketDescription(e.target.value)} id="description" className="col-span-3 p-2 border rounded-md" rows={4} />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="submit" onClick={async () => {
                            await createTicket(newTicketTitle, newTicketDescription)
                            onCreateEvent();
                            setNewTicketTitle('');
                            setNewTicketDescription('');
                            toast({
                                variant: "success",
                                title: "Ticket sent",
                                description: `Our support team will get back to you soon.`,
                              });
                        }}>Submit</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
