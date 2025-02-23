import Header from "@/design/organisms/Header";
import { useUser } from "@/context/userContext";
import { Ticket } from "@/models/ticket.model";
import { useState, useEffect } from "react";
import { getAllTickets, getTicketById, getTicketsByUserId, updateTicketAssignee, updateTicketStatus } from "@/services/ticketService";
import { createMessage } from "@/services/messageService";
import Heading from "@/design/atoms/Heading";
import { CreateTicketDialog } from "@/design/organisms/CreateTicketDialog";
import io from "socket.io-client";
import { TicketCard } from "@/design/organisms/TicketCard";
import TicketStatusSelect from "@/design/molecules/TicketStatusDropDown";
import { useNavigate } from "react-router-dom";
import { TicketDetails } from "@/design/organisms/TicketDetails";

const TicketPage = () => {
    const user = useUser();
    const navigate = useNavigate();
    const [allTickets, setAllTickets] = useState<Ticket[]>([]);
    const [status, setStatus] = useState<string>("all");
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null); // Track selected ticket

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
    };

    useEffect(() => {
        if (!user.user) {
            navigate("/login");
        } else {
            fetchTickets().then((tickets) => {
                setAllTickets(tickets);
            }).then(() => setupSocket());
        }
    }, []);

    const handleAssign = async (ticketId: string) => {
        if (user.user?._id) {
            await createMessage(ticketId, 'Your Ticket is assigned to ' + user.user.username);
            await updateTicketAssignee(ticketId, user.user._id);

            // Fetch the updated ticket data
            const updatedTickets = await fetchTickets();
            setAllTickets(updatedTickets);

            // Reset the selected ticket to force the user to select a ticket again
            setSelectedTicket(null);
        }
    };

    const handleTicketClick = (ticket: Ticket) => {
        getTicketById(ticket._id).then((ticket) => {
            setSelectedTicket(ticket); // Set the selected ticket
        });
    };

    const handleCloseTicket = async (ticketId: string) => {
        if (ticketId) updateTicketStatus(ticketId, "closed")
            .then(() => fetchTickets())
            .then((tickets) => setAllTickets(tickets));

       setSelectedTicket(null); // Reset the selected ticket     
    }

    return (
        <div>
            <Header />
            <div className="flex justify-between items-center mx-6 my-6">
                <Heading level="h1" className="text-xl font-oswald">Tickets</Heading>
            </div>
            <div className="mx-6 my-6">
                <div className="flex justify-between items-center">
                    <div className="flex flex-col space-y-2">
                        <div className="text-sm font-oswald text-black font-normal">
                            Status
                        </div>
                        <TicketStatusSelect
                            value={status}
                            onChange={(value) => {
                                setStatus(value);
                                if (value === "all") {
                                    fetchTickets().then((tickets) => {
                                        setAllTickets(tickets);
                                    });
                                } else if (value === "open") {
                                    fetchTickets().then((tickets) => {
                                        const openTickets = tickets.filter(ticket => ticket.status === "open");
                                        setAllTickets(openTickets);
                                    });
                                } else if (value === "closed") {
                                    fetchTickets().then((tickets) => {
                                        const closedTickets = tickets.filter(ticket => ticket.status === "closed");
                                        setAllTickets(closedTickets);
                                    });
                                } else if (value === "assigned") {
                                    fetchTickets().then((tickets) => {
                                        const assignedTickets = tickets.filter(ticket => ticket.assigned_at === user.user?._id);
                                        setAllTickets(assignedTickets);
                                    });
                                }
                            }}
                        />
                    </div>

                    {user.user?.role === "user" && (
                        <CreateTicketDialog onCreateEvent={() => { fetchTickets().then((tickets) => setAllTickets(tickets)) }} />
                    )}
                </div>

                {/* Split layout into two columns */}
                <div className="flex mt-2">
                    {/* Left column: Ticket list (scrollable) */}
                    <div className="w-1/4 pr-4 overflow-y-auto max-h-[calc(100vh-230px)] scrollbar-custom">
                        <div className="space-y-2">
                            {allTickets.map(ticket => (
                                <div
                                    key={ticket._id}
                                    onClick={() => handleTicketClick(ticket)}
                                    className="cursor-pointer"
                                >
                                    <TicketCard
                                        ticket={ticket}
                                        onAssign={handleAssign}
                                        onTicketClick={handleTicketClick}
                                        isSelected={selectedTicket?._id === ticket._id}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right column: Ticket details */}
                    <div className="w-3/4 pl-4">
                        {selectedTicket ? (
                            <TicketDetails ticket={selectedTicket} onCloseTicket={handleCloseTicket}/> // Use the TicketDetails component
                        ) : (
                            <div className="p-6 border border-gray-200 rounded-lg text-gray-500">
                                Select a ticket to view details.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TicketPage;