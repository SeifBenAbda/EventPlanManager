import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import { ObjectId } from 'mongodb';
import { generateLog } from '../../lib/generateLog';
import { getSocketIO } from '../../lib/socket';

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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/tickets', 'GET', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }

        const tickets = await db.collection('tickets').find().sort({ created_at: -1 }).toArray();

        generateLog(db, req.body.callerId, null, '/tickets', 'GET', 200, 'OK');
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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { ticketId } = req.params;

        if (!ticketId) {
            generateLog(db, req.body.callerId, null, '/tickets/:ticketId', 'GET', 400, 'Ticket Id is required');
            res.status(400).json({ status: 400, message: 'Ticket Id is required' });
            return;
        }

        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'GET', 404, 'Ticket not found');
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'GET', 200, 'OK');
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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { userId } = req.params;

        if (!userId) {
            generateLog(db, req.body.callerId, null, '/tickets/user/:userId', 'GET', 400, 'User Id is required');
            res.status(400).json({ status: 400, message: 'User Id is required' });
            return;
        }

        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

        if (!user) {
            generateLog(db, req.body.callerId, new ObjectId(userId), '/tickets/user/:userId', 'GET', 404, 'User not found');
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        const ticketsOfUser = await db.collection('tickets').find({ 'created_by': new ObjectId(userId) }).sort({ created_at: -1 }).toArray();

        generateLog(db, req.body.callerId, new ObjectId(userId), '/tickets/user/:userId', 'GET', 200, 'OK');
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

    try {
        const io = getSocketIO();
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { title, description } = req.body;
        if (!title || !description ) {
            generateLog(db, req.body.callerId, null, '/tickets', 'POST', 400, 'Title and description are required');
            res.status(400).json({ status: 400, message: 'Title and description are required' });
            return;
        }

        const user = await db.collection('users').findOne({ _id: new ObjectId(req.body.callerId) });
        if (user) {
            delete user.password;
        } else {
            generateLog(db, req.body.callerId, null, '/tickets', 'POST', 404, 'User not found');
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        const status = "open";
        const _id = new ObjectId();
        const created_at = new Date();
        const created_by = user._id;
        const assigned_at = null;

        const newTicket = { _id: _id, title, description, status, created_at, created_by, assigned_at };
        await db.collection('tickets').insertOne(newTicket);

        generateLog(db, req.body.callerId, newTicket._id, '/tickets', 'POST', 201, 'New ticket created');
        io.emit('refresh tickets', 'New ticket created');
        res.status(201).json({ status: 201, ticket: newTicket });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const updateTicket = async (req: Request, res: Response) => {
    if (req.method !== 'PUT') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    try {
        const io = getSocketIO();
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { ticketId } = req.params;
        const { title, description, assigned_at, status, callerRole } = req.body;
    
        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/tickets/:ticketId', 'PUT', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }
    
        if (!ticketId) {
            generateLog(db, req.body.callerId, null, '/tickets/:ticketId', 'PUT', 400, 'Ticket Id is required');
            res.status(400).json({ status: 400, message: 'Ticket Id is required' });
            return;
        }
    
        if (!title && !description && !status && !assigned_at) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 400, 'At least one field is required');
            res.status(400).json({ status: 400, message: 'At least one field is required' });
            return;
        }

        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 404, 'Ticket not found');
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        if (status && status !== "open" && status !== "closed" ) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 400, 'Status: Invalid value');
            res.status(400).json({ status: 400, message: 'Status: Invalid value.'});
            return;
        }

        if (status && status === ticket.status ) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 400, 'The new status is the same as the current status');
            res.status(400).json({ status: 400, message: 'The new status is the same as the current status.'});
            return;
        }

        let user = null;
        if (assigned_at) {
            user = await db.collection('users').findOne({ _id: new ObjectId(assigned_at) });
            if (!user) {
                generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 404, 'User not found');
                res.status(404).json({ status: 404, message: 'User not found' });
                return;
            } 
            
            if (user.role !== 'admin') {
                generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 400, 'Assigned user is not an admin');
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
            assigned_at: user?._id || ticket.assigned_at
        }

        await db.collection('tickets').updateOne({ _id: new ObjectId(ticketId) }, { $set: updatedTicket });
        
        generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId', 'PUT', 200, 'Ticket updated');
        io.emit('refresh ticket ' + ticket._id, 'Ticket updated');
        io.emit('refresh tickets', 'Ticket updated');
        res.status(200).json({ status: 200, ticket: updatedTicket});
    } catch (error) {
        errorHandler(res, error);
    }
}

