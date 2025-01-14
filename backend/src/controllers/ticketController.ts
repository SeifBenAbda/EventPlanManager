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
        const db = client.db('FWE-Project');
        const tickets = await db.collection('tickets').find().toArray();
        res.status(200).json({ status: 200, tickets: tickets });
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

        const ticketsOfUser = await db.collection('tickets').find({ created_by: new ObjectId(userId) }).toArray();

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
        const db = client.db('FWE-Project');

        const new_title = title;
        const new_description = description;
        const new_status = "open";
        const new_id = new ObjectId();
        const created_at = new Date();
        const created_by = new ObjectId(req.body.callerId);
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
    const { newTitle, newDescription, newAssignedAt, newStatus, callerRole } = req.body;

    if (callerRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

    if (!ticketId) {
        res.status(400).json({ status: 400, message: 'Ticket Id is required' });
        return;
    }

    if (!newTitle && !newDescription && !newStatus && !newAssignedAt) {
        res.status(400).json({ status: 400, message: 'At least one field is required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const db = client.db('FWE-Project');
        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        if (newStatus && newStatus !== "open" && newStatus !== "closed" ) {
            res.status(400).json({ status: 400, message: 'Status: Invalid value.'});
            return;
        }

        if (newStatus && newStatus === ticket.status ) {
            res.status(400).json({ status: 400, message: 'The new status is the same as the current status.'});
            return;
        }

        let user = null;
        if (newAssignedAt) {
            user = await db.collection('users').findOne({ _id: new ObjectId(newAssignedAt) });
            if (!user) {
                res.status(404).json({ status: 404, message: 'User not found' });
                return;
            }
        }      

        const updatedTicket = {
            title: newTitle || ticket.title,
            description: newDescription || ticket.description,
            created_by: ticket.created_by,
            status: newStatus || ticket.status,
            created_at: ticket.created_at,
            assigned_at: newAssignedAt || ticket.assigned_at
        }

        await db.collection('tickets').updateOne({ _id: new ObjectId(ticketId) }, { $set: updatedTicket });
        res.status(200).json({ status: 200, ticket: updatedTicket});
    } catch (error) {
        errorHandler(res, error);
    }
}

