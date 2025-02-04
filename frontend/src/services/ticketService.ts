import { Ticket } from "@/models/ticket.model";

export const getAllTickets = async () => {
    try {
        const response = await fetch("http://localhost:4000/tickets/", {
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch tickets: ${response.statusText}`);
        }
        const data = await response.json();
        let tickets: Ticket[] = [];
        for (const ticket of data.tickets) {
            const _ticket: Ticket = {
                _id: ticket._id,
                title: ticket.title,
                description: ticket.description,
                created_by: ticket.created_by,
                status: ticket.status,
                created_at: new Date(ticket.created_at),
                assigned_at: ticket.assigned_at,
            };
            tickets.push(_ticket);
        }
        return tickets;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error fetching tickets:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}

export const getTicketById = async (id: string) => {
    try {
        const response = await fetch(`http://localhost:4000/tickets/${id}`, {
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch ticket: ${response.statusText}`);
        }
        const data = await response.json();
        const ticket: Ticket = {
            _id: data.ticket._id,
            title: data.ticket.title,
            description: data.ticket.description,
            created_by: data.ticket.created_by,
            status: data.ticket.status,
            created_at: new Date(data.ticket.created_at),
            assigned_at: data.ticket.assigned_at,
        };
        return ticket;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error fetching ticket:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}

export const getTicketsByUserId = async (userId: string) => {
    try {
        const response = await fetch(`http://localhost:4000/tickets/user/${userId}`, {
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch tickets: ${response.statusText}`);
        }
        const data = await response.json();
        let tickets: Ticket[] = [];
        for (const ticket of data.tickets) {
            const _ticket: Ticket = {
                _id: ticket._id,
                title: ticket.title,
                description: ticket.description,
                created_by: ticket.created_by,
                status: ticket.status,
                created_at: new Date(ticket.created_at),
                assigned_at: ticket.assigned_at,
            };
            tickets.push(_ticket);
        }
        return tickets;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error fetching tickets:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}

export const createTicket = async (title: string, description: string) => {
    try {
        const response = await fetch("http://localhost:4000/tickets/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ title, description }),
        });
        if (!response.ok) {
            throw new Error(`Failed to create ticket: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error creating ticket:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}

export const updateTicketAssignee = async (id: string, assigned_at: string) => {
    try {
        const response = await fetch(`http://localhost:4000/tickets/${id}/assign`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ assigned_at }),
        });
        if (!response.ok) {
            throw new Error(`Failed to update ticket assignee: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error updating ticket assignee:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}

export const updateTicketStatus = async (id: string, status: string) => {
    try {
        const response = await fetch(`http://localhost:4000/tickets/${id}/status`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ status }),
        });
        if (!response.ok) {
            throw new Error(`Failed to update ticket status: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error updating ticket status:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}