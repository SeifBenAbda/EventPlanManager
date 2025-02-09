import Header from "@/design/organisms/Header";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Ticket } from "@/models/ticket.model";
import { Message } from "@/models/message.model";
import { getTicketById, updateTicketStatus } from "@/services/ticketService";
import { createMessage, getAllMessagesByTicketId } from "@/services/messageService";
import { useUser } from "@/context/userContext";
import { useNavigate } from "react-router-dom";
import Heading from "@/design/atoms/Heading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import io from "socket.io-client";

const MessagePage = () => { 
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [allMessages, setAllMessages] = useState<Message[]>([]);
    const [message, setMessage] = useState<string>("");
    const ticketId = useParams().ticketId;
    const navigate = useNavigate();
    const user = useUser();

    const fetchTicketById = async () => {
        if (!ticketId) {
            return;
        }
        try {
            const ticket = await getTicketById(ticketId);
            setTicket(ticket);
        } catch (error) {
            if (error instanceof Error && error.message === "Failed to fetch tickets: Unauthorized") {
                navigate("/login");
            }
        }
    }

    const fetchAllMessagesByTicketId = async () => {
        if (!ticketId) {
            return;
        }
        try {
            const messages = await getAllMessagesByTicketId(ticketId);
            setAllMessages(messages);
        } catch (error) {
            if (error instanceof Error && error.message === "Failed to fetch messages: Unauthorized") {
                navigate("/login");
            }
        }
    }

    useEffect(() => {
        const socket = io("http://localhost:4000");
        const handleRefreshMessages = () => {
            console.log("messages");
            fetchAllMessagesByTicketId();
        };

        socket.on("refresh messages", handleRefreshMessages);

        return () => {
            socket.off("refresh messages", handleRefreshMessages);
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        fetchTicketById();
        fetchAllMessagesByTicketId();
    }, [ticketId]);

    return (
        <div>
            <Header />
            <div className="flex flex-row my-6 w-full h-[calc(100vh-96px)]">
                <div className="flex flex-col w-1/3 ml-6 h-full border border-gray-300 p-4 rounded-tl-lg rounded-bl-lg">
                    <Heading level="h1" className="text-xl font-oswald">Title: {ticket?.title}</Heading>
                    <p>Description: {ticket?.description}</p>
                    <p>Created at: {ticket?.created_at instanceof Date ? ticket.created_at.toLocaleString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) : "N/A"}</p>
                    <p>Created by: {ticket?.created_by}</p>
                    <p>Status: {ticket?.status}</p>
                    {ticket?.assigned_at ? <p>Assigned to: {ticket.assigned_at}</p> : <p>Unassigned</p>}
                    {user.user?.role === 'admin' && ticket?.status === "open" &&
                    <Button onClick={() => {
                        if (ticketId) {
                            updateTicketStatus(ticketId, "closed").then(() => {
                                fetchTicketById();
                            });
                        }
                    }}>Close ticket</Button>
                    }
                </div>
                <div className="flex flex-col w-2/3 mr-6 h-full border-t border-r border-b rounded-tr-lg rounded-br-lg border-gray-300 p-4">
                    <Heading level="h1" className="text-xl font-oswald">Chat support</Heading>
                    <div className="flex flex-col border-t h-full overflow-y-auto mt-6 mb-4" ref={(el) => { if (el) el.scrollTop = el.scrollHeight; }}>
                    {allMessages.map((message) => (
                        <div key={message._id} className={`flex flex-col border border-gray-300 p-4 my-2 w-fit rounded-lg ${message.sender === user.user?._id ? 'self-end bg-[#5599ff] text-white' : ''}`}>
                            <p>{message.message}</p>
                            <p>{message.created_at instanceof Date ? message.created_at.toLocaleString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) : "N/A"}</p>
                        </div>
                    ))}
                    </div>
                    
                    <div className="flex flex-row">
                        <Input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
                        <Button onClick={() => {
                            if (ticketId) {
                                createMessage(ticketId, message).then(() => {
                                    setMessage("");
                                });
                            }
                        }}>Send</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MessagePage;