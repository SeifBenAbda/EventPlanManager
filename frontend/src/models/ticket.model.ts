import { User } from "./user.model";


export interface Ticket {
    _id: string;
    title: string;
    description: string;
    created_by: string | User;
    status: string; //open or closed 
    created_at: Date;
    assigned_at: string | User;
}