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

export const getLatestMesageByTicketId = async (req: Request, res: Response) => {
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
            generateLog(db, req.body.callerId, null, '/tickets/:ticketId/messages/latest', 'GET', 400, 'ticketId field is required');
            res.status(400).json({ status: 400, message: 'Ticket Id is required' });
            return;
        }

        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId/messages/latest', 'GET', 404, 'Ticket not found');
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        const messages = await db.collection('messages').find({ 'ticket': new ObjectId(ticketId) }).sort({ created_at: -1 }).limit(1).toArray();

        generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId/messages/latest', 'GET', 200, 'OK');
        res.status(200).json({ status: 200, message: messages[0] });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const getMessagesByTicketId = async (req: Request, res: Response) => {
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
            generateLog(db, req.body.callerId, null, '/tickets/:ticketId/messages', 'GET', 400, 'ticketId field is required');
            res.status(400).json({ status: 400, message: 'Ticket Id is required' });
            return;
        }
    

        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });

        if (!ticket) {
            generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId/messages', 'GET', 404, 'Ticket not found');
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        const messages = await db.collection('messages').find({ 'ticket': new ObjectId(ticketId) }).toArray();

        generateLog(db, req.body.callerId, new ObjectId(ticketId), '/tickets/:ticketId/messages', 'GET', 200, 'OK');
        res.status(200).json({ status: 200, messages: messages });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const createMessage = async (req: Request, res: Response) => {
    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { ticketId } = req.params;

    if (!ticketId) {
        res.status(400).json({ status: 400, message: 'Ticket Id is required' });
        return;
    }

    const { message } = req.body;
    if (!message) {
        res.status(400).json({ status: 400, message: 'Message is required' });
        return;
    }

    try {
        const io = getSocketIO();
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const ticket = await db.collection('tickets').findOne({ _id: new ObjectId(ticketId) });
        const sender = await db.collection('users').findOne({ _id: new ObjectId(req.body.callerId) });

        if (!ticket) {
            res.status(404).json({ status: 404, message: 'Ticket not found' });
            return;
        }

        if (!sender) {
            res.status(404).json({ status: 404, message: 'Sender not found' });
            return;
        }

        const id = new ObjectId();
        const created_at = new Date();

        const newMessage = { _id: id, ticket: ticket._id, sender: sender._id, message, created_at };
        await db.collection('messages').insertOne(newMessage);
        io.emit('refresh messages for ticket ' + ticket._id, 'New message created');
        res.status(201).json({ status: 201, message: newMessage });
    } catch (error) {
        errorHandler(res, error);
    }
}



