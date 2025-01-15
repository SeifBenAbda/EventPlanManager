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

export const getMessagesByTicketId = async (req: Request, res: Response) => {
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

        const messages = await db.collection('messages').find({ 'ticket._id': new ObjectId(ticketId) }).toArray();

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

        const new_message = message;
        const new_id = new ObjectId();
        const created_at = new Date();

        await db.collection('messages').insertOne({ _id: new_id, ticket: ticket, sender: sender, message: new_message, created_at: created_at});
        res.status(201).json({ status: 201, message: { _id: new_id, ticket: ticket, sender: sender, message: new_message, created_at: created_at} });
    } catch (error) {
        errorHandler(res, error);
    }
}



