import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import { ObjectId } from 'mongodb';

const errorHandler = (res: Response, error: unknown) => {
    if (error instanceof Error) {
        res.status(500).json({ status: 500, message: error.message });
    } else {
        res.status(500).json({ status: 500, message: 'Internal server error' });
    }
}

export const getAllTickets = async (req: Request, res: Response) => {
    if (req.method !== 'GET') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { callerRole } = req.body;
    if (callerRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const tickets = await db.collection('tickets').find().toArray();
        res.status(200).json({ status: 200, tickets: tickets });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const getTicketById = async (req: Request, res: Response) => {
    if (req.method !== 'GET') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { ticketId } = req.params;

    if (!ticketId) {
        res.status(400).json({ status: 400, message: 'Ticket Id is required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        res.status(200).json({ status: 200, ticket: ticket });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const getTicketsByUserId = async (req: Request, res: Response) => {
    if (req.method !== 'GET') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { userId } = req.params;

    if (!userId) {
        res.status(400).json({ status: 400, message: 'User Id is required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

        if (!user) {
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        const ticketsOfUser = await db.collection('tickets').find({ 'created_by._id': new ObjectId(userId) }).toArray();

        res.status(200).json({ status: 200, tickets: ticketsOfUser });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const createTicket = async (req: Request, res: Response) => {
    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { title, description } = req.body;
    if (!title || !description ) {
        res.status(400).json({ status: 400, message: 'Title and description are required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const user = await db.collection('users').findOne({ _id: new ObjectId(req.body.callerId) });
        if (user) {
            delete user.password;
        }

        const new_title = title;
        const new_description = description;
        const new_status = "open";
        const new_id = new ObjectId();
        const created_at = new Date();
        const created_by = user;
        const assigned_at = null;

        await db.collection('tickets').insertOne({ _id: new_id, title: new_title, description: new_description, status: new_status, created_at: created_at, created_by: created_by, assigned_at: assigned_at});
        res.status(201).json({ status: 201, ticket: { _id: new_id, title: new_title, description: new_description, status: new_status, created_at: created_at, created_by: created_by, assigned_at: assigned_at } });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const updateTicket = async (req: Request, res: Response) => {
    if (req.method !== 'PUT') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { ticketId } = req.params;
    const { title, description, assigned_at, status, callerRole } = req.body;

    if (callerRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

    if (!ticketId) {
        res.status(400).json({ status: 400, message: 'Ticket Id is required' });
        return;
    }

    if (!title && !description && !status && !assigned_at) {
        res.status(400).json({ status: 400, message: 'At least one field is required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        if (status && status !== "open" && status !== "closed" ) {
            res.status(400).json({ status: 400, message: 'Status: Invalid value.'});
            return;
        }

        if (status && status === ticket.status ) {
            res.status(400).json({ status: 400, message: 'The new status is the same as the current status.'});
            return;
        }

        let user = null;
        if (assigned_at) {
            user = await db.collection('users').findOne({ _id: new ObjectId(assigned_at) });
            if (!user) {
                res.status(404).json({ status: 404, message: 'User not found' });
                return;
            } 
            
            if (user.role !== 'admin') {
                res.status(400).json({ status: 400, message: 'Assigned user is not an admin' });
                return;
            }

            delete user.password;
            
        }      

        const updatedTicket = {
            title: title || ticket.title,
            description: description || ticket.description,
            created_by: ticket.created_by,
            status: status || ticket.status,
            created_at: ticket.created_at,
            assigned_at: user || ticket.assigned_at
        }

        await db.collection('tickets').updateOne({ _id: new ObjectId(ticketId) }, { $set: updatedTicket });
        res.status(200).json({ status: 200, ticket: updatedTicket});
    } catch (error) {
        errorHandler(res, error);
    }
}

