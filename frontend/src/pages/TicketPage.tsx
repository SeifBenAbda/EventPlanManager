import Header from "@/design/organisms/Header";
import { useUser } from "@/context/userContext";
import { Ticket } from "@/models/ticket.model";
import { useState, useEffect } from "react";
import { getAllTickets, getTicketsByUserId } from "@/services/ticketService";
import { buttonVariants } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom";
import Heading from "@/design/atoms/Heading";
import { CreateTicketDialog } from "@/design/organisms/CreateTicketDialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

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
                        <CreateTicketDialog onCreateEvent={() => {fetchTickets().then((tickets) => setAllTickets(tickets))}}/>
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