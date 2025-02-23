import { Message } from "@/models/message.model";

const API_URL = import.meta.env.VITE_API_URL;

export const getAllMessagesByTicketId = async (ticketId: string) => {
    try {
        const response = await fetch(`${API_URL}/messages/ticket/${ticketId}`, {
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch messages: ${response.statusText}`);
        }
        const data = await response.json();
        const messages: Message[] = [];
        for (const message of data.messages) {
            const _message: Message = {
                _id: message._id,
                ticket: message.ticket_id,
                sender: message.sender,
                message: message.message,
                created_at: new Date(message.created_at),
            };
            messages.push(_message);
        }
        return messages;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(`${error.message}`);
        } else {
            throw new Error("Unexpected error");
        }
    }
}

export const createMessage = async (ticketId: string, message: string) => {
    try {
        const response = await fetch(`${API_URL}/messages/ticket/${ticketId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                message: message,
            }),
        });
        if (!response.ok) {
            throw new Error(`Failed to create message: ${response.statusText}`);
        }
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(`${error.message}`);
        } else {
            throw new Error("Unexpected error");
        }
    }
}