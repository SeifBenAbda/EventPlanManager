import Header from "@/design/organisms/Header";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Ticket } from "@/models/ticket.model";
import { User } from "@/models/user.model";
import { Message } from "@/models/message.model";
import { getTicketById, updateTicketStatus } from "@/services/ticketService";
import { createMessage, getAllMessagesByTicketId } from "@/services/messageService";
import { getUserById } from "@/services/userService";
import { useUser } from "@/context/userContext";
import { useNavigate } from "react-router-dom";
import Heading from "@/design/atoms/Heading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import io from "socket.io-client";

const MessagePage = () => { 
    const [ticketCreator, setTicketCreator] = useState<User | null>(null);
    const [assignee, setAssignee] = useState<User | null>(null);
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [allMessages, setAllMessages] = useState<Message[]>([]);
    const [message, setMessage] = useState<string>("");
    const ticketId = useParams().ticketId;
    const navigate = useNavigate();
    const user = useUser();

    const fetchTicketCreator = async (id: string) => {
        try {
            const user = await getUserById(id);
            setTicketCreator(user);
        } catch (error) {
            if (error instanceof Error && error.message === "Failed to fetch user: Unauthorized") {
                navigate("/login");
            }
        }
    }

    const fetchTicketAssignee = async (id: string) => {
        try {
            const user = await getUserById(id);
            setAssignee(user);
        } catch (error) {
            if (error instanceof Error && error.message === "Failed to fetch user: Unauthorized") {
                navigate("/login");
            } else {
                setAssignee(null);
            }
        }
    }

    const fetchTicketById = async () => {
        if (!ticketId) {
            return;
        }
        try {
            const ticket = await getTicketById(ticketId);
            setTicket(ticket);
            fetchTicketCreator(ticket?.created_by || "")
            fetchTicketAssignee(ticket?.assigned_at || "")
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
            fetchAllMessagesByTicketId();
        };

        const handleRefreshTickets = () => {
            fetchTicketById();
        }

        socket.on("refresh messages", handleRefreshMessages);
        socket.on("refresh tickets", handleRefreshTickets);

        return () => {
            socket.off("refresh messages", handleRefreshMessages);
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        fetchTicketById()
        fetchAllMessagesByTicketId();
    }, [ticketId]);

    return (
        <div>
            <Header />
            <div className="flex flex-row my-6 w-full h-[calc(100vh-96px)]">
                <div className="flex flex-col gap-5 w-1/3 ml-6 h-full border border-black p-4 rounded-tl-lg rounded-bl-lg">
                    <Heading level="h1" className="text-xl font-oswald">Title: {ticket?.title}</Heading>
                    <p className="mt-2">Description: {ticket?.description}</p>
                    <p>Created at: {ticket?.created_at instanceof Date ? ticket.created_at.toLocaleString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) : "N/A"}</p>
                    <p>Created by: {ticketCreator?.username}</p>
                    <p>Status: {ticket?.status}</p>
                    {ticket?.assigned_at ? <p>Assigned to: {assignee?.username}</p> : <p>Unassigned</p>}
                    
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
                <div className="flex flex-col w-2/3 mr-6 h-full border-t border-r border-b rounded-tr-lg rounded-br-lg border-black">
                    <Heading level="h1" className="text-xl font-oswald p-4">Chat support</Heading>
                    <div className="flex flex-col border-t border-black h-full overflow-y-auto mt-2 mb-4" ref={(el) => { if (el) el.scrollTop = el.scrollHeight; }}>
                    {allMessages.map((message) => (
                        <div key={message._id} className={`flex flex-col border border-gray-300 p-2 my-2 max-w-md w-fit rounded-lg ${message.sender === user.user?._id ? 'self-end bg-[#5599ff] text-white mr-4' : 'ml-4'}`}>
                            <p className="w-full break-words">{message.message}</p>
                            <p className="self-end text-[11px]">{message.created_at instanceof Date ? message.created_at.toLocaleString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }) : "N/A"}</p>
                        </div>
                    ))}
                    </div>
                    
                    {(user.user?.role == 'user' && ticket?.assigned_at == user.user?._id) || (ticket?.assigned_at && ticket?.status === "open") &&
                    <form className="flex flex-row w-full p-4 bg-gray-200">
                        <Input className="rounded-tr-none rounded-br-none border-black" type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
                        <Button className="rounded-tl-none rounded-bl-none" onClick={(e) => {
                            e.preventDefault();
                            if (ticketId) {
                                createMessage(ticketId, message).then(() => {
                                    setMessage("");
                                });
                            }
                        }}>Send</Button>
                    </form>
                    }
                </div>
            </div>
        </div>
    );
}

export default MessagePage;