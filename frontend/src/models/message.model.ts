import { Ticket } from "./ticket.model";

export interface Message {
    _id: string;
    ticket : Ticket;
    sender : string;
    message : string;
    created_at: Date;
}