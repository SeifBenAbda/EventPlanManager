export interface Ticket {
    _id: string;
    title: string;
    description: string;
    created_by: string;
    status: string; //open or closed 
    created_at: Date;
    assigned_at: string;
}