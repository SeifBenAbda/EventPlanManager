import { useState, useEffect, useRef } from "react";
import { Message } from "@/models/message.model";
import { createMessage, getAllMessagesByTicketId } from "@/services/messageService";
import io, { Socket } from "socket.io-client";
import { getUserById } from "@/services/userService";
import { User } from "@/models/user.model";

export const useMessaging = (ticketId: string) => {
    const [allMessages, setAllMessages] = useState<Message[]>([]);
    const [message, setMessage] = useState<string>("");
    const socketRef = useRef<Socket | null>(null);
    const [ticketAssignee, setAssignee] = useState<User | null>(null);

    const fetchAllMessagesByTicketId = async () => {
        if (!ticketId) return;
        try {
            const messages = await getAllMessagesByTicketId(ticketId);
            setAllMessages(messages);
        } catch (error) {
            console.error("Failed to fetch messages:", error);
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
        // Only create socket connection if we don't have one
        if (!socketRef.current) {
            socketRef.current = io("http://localhost:4000");
        }

        const socket = socketRef.current;

        // Initial fetch
        fetchAllMessagesByTicketId();

        // Setup event listener
        const eventName = "refresh messages";
        console.log("Setting up listener for:", eventName); // Debug log

        socket.on(eventName, () => {
            console.log("Received refresh event"); // Debug log
            fetchAllMessagesByTicketId();
            fetchTicketAssignee(ticketId);
        });

        // Cleanup function
        return () => {
            socket.off(eventName);
            // Only disconnect if component is unmounting
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
            }
        };
    }, [ticketId]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim() && ticketId) {
            try {
                await createMessage(ticketId, message);
                setMessage(""); // Clear input
                // Immediately fetch messages after sending
                await fetchAllMessagesByTicketId();
            } catch (error) {
                console.error("Failed to send message:", error);
            }
        }
    };

    return {
        allMessages,
        message,
        setMessage,
        handleSendMessage,
        ticketAssignee
    };
};