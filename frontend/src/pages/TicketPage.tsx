import Header from "@/design/organisms/Header";
import { useUser } from "@/context/userContext";
import { Ticket } from "@/models/ticket.model";
import { useState, useEffect } from "react";
import { getAllTickets, getTicketsByUserId, updateTicketAssignee } from "@/services/ticketService";
import { createMessage } from "@/services/messageService";
import { buttonVariants } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom";
import Heading from "@/design/atoms/Heading";
import { CreateTicketDialog } from "@/design/organisms/CreateTicketDialog";
import io from "socket.io-client";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button";

const TicketPage = () => {
    const user = useUser();
    const navigate = useNavigate();
    const [allTickets, setAllTickets] = useState<Ticket[]>([]);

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

    const setupSocket = () => {
        const socket = io("http://localhost:4000");
        socket.on("refresh tickets", () => {
            fetchTickets().then((tickets) => setAllTickets(tickets));
        });
    }

    useEffect(() => {
        if (!user.user) {
            navigate("/login");
        } else {
            fetchTickets().then((tickets) => {
                setAllTickets(tickets);
            }).then(() => setupSocket());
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
                        } else if (value === "assigned") {
                            // Action for "Assigned to you"
                            fetchTickets().then((tickets) => {
                                const assignedTickets = tickets.filter(ticket => ticket.assigned_at === user.user?._id);
                                setAllTickets(assignedTickets);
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
                            {user.user?.role === "admin" && (
                                <SelectItem value="assigned">Assigned to you</SelectItem>
                            )}
                        </SelectContent>
                    </Select>

                    {user.user?.role === "user" && (
                        <CreateTicketDialog onCreateEvent={() => { fetchTickets().then((tickets) => setAllTickets(tickets)) }} />
                    )}
                </div>
                <div className="flex flex-col">
                    {allTickets.map(ticket => (
                        <Link to={'/tickets/' + ticket._id + '/messages'} key={ticket._id} className={buttonVariants({ variant: "outline", className: "flex flex-row justify-between bg-gray-200 rounded-md w-full mt-4 h-full" })}>
                            <div className="flex flex-row p-5">
                                <Heading level="h1" className="w-60 overflow-hidden text-ellipsis whitespace-nowrap text-lg">{ticket.title}</Heading>
                                <p className="w-80 ml-10 overflow-hidden text-ellipsis whitespace-nowrap">{ticket.description}</p>
                            </div>
                            <div className="flex flex-row p-5">
                                {(user.user?.role === "admin" && ticket.assigned_at === null) && (
                                    <Button className="mr-20" onClick={(e) => {
                                        e.preventDefault();
                                        if (user.user?._id) {
                                            createMessage(ticket._id, 'Your Ticket is assigned to ' + user.user.username)
                                            updateTicketAssignee(ticket._id, user.user._id).then(() => fetchTickets().then((tickets) => setAllTickets(tickets)));
                                        }
                                    }}>Assign yourself</Button>
                                )}
                                {ticket.assigned_at !== null && (
                                    <p className="w-40 ml-20 overflow-hidden text-ellipsis whitespace-nowrap">Assigned</p>
                                )}
                                <p className={`${ticket.status === "open" ? "text-green-500" : "text-red-500"} self-center w-20 text-center`}>{ticket.status}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TicketPage;
