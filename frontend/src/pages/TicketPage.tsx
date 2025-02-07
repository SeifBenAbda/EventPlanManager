import Header from "@/design/organisms/Header";
import { useUser } from "@/context/userContext";
import { Ticket } from "@/models/ticket.model";
import { useState, useEffect } from "react";
import { getAllTickets, getTicketsByUserId, createTicket } from "@/services/ticketService";
import { buttonVariants, Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"
import { Link, useNavigate } from "react-router-dom";
import Heading from "@/design/atoms/Heading";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog"

const TicketPage = () => {
    const user = useUser();
    const navigate = useNavigate();
    const [allTickets, setAllTickets] = useState<Ticket[]>([]);
    const [newTicketTitle, setNewTicketTitle] = useState('');
    const [newTicketDescription, setNewTicketDescription] = useState('');

    const fetchTickets = async () => {
        let tickets: Ticket[] = [];
        try {
            tickets = user.user?.role === "admin" ? await getAllTickets() : user.user?._id ? await getTicketsByUserId(user.user._id) : [];
        } catch (error) {
            if (error instanceof Error && error.message === "Failed to fetch tickets: Unauthorized") {
                navigate("/login");
            }
        }
        return tickets || [];
    };

    useEffect(() => {
        if (!user.user) {
            navigate("/login");
        } else {
            fetchTickets().then((tickets) => {
                setAllTickets(tickets);
            });
        }
    }, []);

    return (
        <div>
            <Header />
            <div className="flex justify-between items-center mx-6 my-6">
                <Heading level="h1" className="text-xl font-oswald">Your Tickets</Heading>
            </div>
            <div className="mx-6 my-6">
                <div className="flex justify-between items-center">
                    <Select onValueChange={(value) => {
                        if (value === "all") {
                            // Action for "All"
                            fetchTickets().then((tickets) => {
                                setAllTickets(tickets);
                            });
                        } else if (value === "open") {
                            // Action for "Open"
                            fetchTickets().then((tickets) => {
                                const openTickets = tickets.filter(ticket => ticket.status === "open");
                                setAllTickets(openTickets);
                            });
                        } else if (value === "closed") {
                            // Action for "Closed"
                            fetchTickets().then((tickets) => {
                                const closedTickets = tickets.filter(ticket => ticket.status === "closed");
                                setAllTickets(closedTickets);
                            });
                        }
                    }}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="open">Open</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                    </Select>
                
                    {user.user?.role === "user" && (
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline">Create a new ticket</Button>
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
                                    <Button type="submit" onClick={async () => {
                                        await createTicket(newTicketTitle, newTicketDescription)
                                        fetchTickets().then((tickets) => {
                                            setAllTickets(tickets);
                                        });
                                    }}>Submit</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    )}
                </div>
                {allTickets.map(ticket => (
                    <div key={ticket._id}>
                        <Link to={'/schedule'} className={buttonVariants({ variant: "outline", className: "flex flex-row justify-between bg-gray-200 rounded-md w-full mt-4" })}>
                            <p>{ticket.title}</p>
                            <p>{ticket.description}</p>
                            <p>{ticket.status}</p>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TicketPage;