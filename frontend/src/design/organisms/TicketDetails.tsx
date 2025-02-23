import { Ticket } from "@/models/ticket.model";
import { User } from "@/models/user.model";
import { useState, useEffect, useRef } from "react";
import { getUserById } from "@/services/userService";
import { useUser } from "@/context/userContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMessaging } from "@/hooks/useMessages";
import { Message } from "@/models/message.model";


interface TicketDetailsProps {
    ticket: Ticket;
    onCloseTicket: (ticketId: string) => void; // New prop for handling ticket close
}

export const TicketDetails = ({ ticket, onCloseTicket }: TicketDetailsProps) => {
    const [ticketCreator, setTicketCreator] = useState<User | null>(null);
    const [assignee, setAssignee] = useState<User | null>(null);
    const user = useUser();
    const messagesEndRef = useRef<HTMLDivElement>(null); // Ref for auto-scrolling

    // Use the custom hook for messaging
    const { allMessages, message, setMessage, handleSendMessage, ticketAssignee } = useMessaging(ticket._id);

    const fetchTicketCreator = async (id: string) => {
        try {
            const user = await getUserById(id);
            setTicketCreator(user);
        } catch (error) {
            console.error("Failed to fetch ticket creator: ", error);
        }
    };

    const fetchTicketAssignee = async (id: string) => {
        try {
            const user = await getUserById(id);
            setAssignee(user);
            console.log("This Ticket is Assigned to : ", user.username);
        } catch (error) {
            setAssignee(null);
            console.error("Failed to fetch ticket assignee: ", error);
        }
    };

    useEffect(() => {
        console.log("Ticket Received : ", ticket);
        fetchTicketCreator(ticket.created_by || "");
        fetchTicketAssignee(ticket.assigned_at || "");
    }, [ticket._id, ticketAssignee]);

    // Auto-scroll to the bottom when messages are updated
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [allMessages]);

    const handleCloseTicket = async () => {
        if (ticket._id) {
            await onCloseTicket(ticket._id); // Call the onCloseTicket callback
        }
    };

    const getStatusDecoration = (status: string) => {
        if (status === "open") {
            return "bg-green-500 border-green-500 rounded-md p-1 text-whiteSecond w-24 text-center font-source_sans font-normal";
        } else {
            return "bg-red-500 border-red-500 rounded-md p-1 text-whiteSecond w-24 text-center font-source_sans font-normal";
        }
    };

    const getMessageDateColor = (message_sender: string) => {
        const isAdmin = user.user?.role === "admin";
        if (isAdmin) {
            return user.user?._id === message_sender ? "text-whiteSecond" : "text-gray-600";
        } else {
            return user.user?._id === message_sender ? "text-whiteSecond" : "text-gray-600";
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Ticket Information */}
            <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between">
                    {/* Left Column: Status and Creation Date */}
                    <div className="flex flex-col space-y-2">
                        <div className="flex flex-row space-x-2 items-center">
                            <div className="font-source_sans font-normal">Status : </div>
                            <div className={getStatusDecoration(ticket.status)}>{ticket.status}</div>
                        </div>
                        <p className="text-gray-700 text-sm font-source_sans">
                            Created at: {new Date(ticket.created_at).toLocaleDateString()}
                        </p>
                    </div>

                    {/* Center Column: Title and Description */}
                    <div className="flex flex-col space-y-2 text-center">
                        <h2 className="text-xl font-source_sans">{ticket.title}</h2>
                        <p className="text-gray-700 text-sm font-source_sans">{ticket.description}</p>
                    </div>

                    {/* Right Column: Creator, Assignee, and Close Button */}
                    <div className="flex flex-col space-y-2">
                        <p className="text-sm text-gray-600 font-source_sans">Created by: {ticketCreator?.username || "Loading..."}</p>
                        <p className="text-sm text-gray-600 font-source_sans">
                            Assigned to: {assignee?.username || "Unassigned"}
                        </p>
                        {user.user?.role === "admin" && ticket.status === "open" && (
                            <Button onClick={handleCloseTicket} className="bg-red-500 hover:bg-red-600 text-white font-source_sans">
                                Close Ticket
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Chat Section */}
            <div className="flex-1 flex flex-col ">
                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto max-h-[calc(100vh-460px)] scrollbar-custom p-4">
                    {allMessages.map((message: Message) => (
                        <div
                            key={message._id}
                            className={`flex mb-4 ${
                                message.sender === user.user?._id
                                    ? "justify-end" // Align to the right for the sender
                                    : "justify-start" // Align to the left for others
                            }`}
                        >
                            <div
                                className={`max-w-md w-fit p-3 rounded-lg ${
                                    message.sender === user.user?._id
                                        ? "bg-[#5599ff] text-white" // Sender's message style
                                        : "bg-gray-100" // Others' message style
                                }`}
                            >
                                <p className="break-words">{message.message}</p>
                                <p className={`text-xs ${getMessageDateColor(message.sender)} mt-1`}>
                                    {new Date(message.created_at).toLocaleString("en-US", {
                                        month: "2-digit",
                                        day: "2-digit",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        hour12: true,
                                    })}
                                </p>
                            </div>
                        </div>
                    ))}
                    {/* Empty div for auto-scrolling */}
                    <div ref={messagesEndRef} />
                </div>

                {/* Message Input (Fixed at the Bottom) */}
                {(assignee?._id === user.user?._id || user.user?._id === ticket.created_by) && ticket.status === "open" ? (
                    <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
                        <div className="flex gap-2">
                            <Input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1"
                            />
                            <Button type="submit">Send</Button>
                        </div>
                    </form>
                ) : null}
            </div>
        </div>
    );
};