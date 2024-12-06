import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcrypt';

const errorHandler = (res: Response, error: unknown) => {
    if (error instanceof Error) {
        res.status(500).json({ status: 500, message: error.message });
    } else {
        res.status(500).json({ status: 500, message: 'Internal server error' });
    }
}

export const createUser = async (req: Request, res: Response) => {
    const { username, password, role, userRole } = req.body;
    if (userRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    if (!username || !password || !role) {
        res.status(400).json({ status: 400, message: 'Username, password and role are required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const db = client.db('FWE-Project');
        const user = await db.collection('users').findOne({ username });

        if (user) {
            res.status(409).json({ status: 409, message: 'User already exists' });
            return;
        }

        const new_username = username
        const new_password = bcrypt.hashSync(req.body.password, 12);
        const new_role = role;
        const new_id = new ObjectId();
        const created_at = new Date();

        await db.collection('users').insertOne({ _id: new_id, username: new_username, password: new_password, role: new_role, created_at: created_at });
        res.status(201).json({ status: 201, user: { _id: new_id, username: new_username, role: new_role, created_at: created_at } });
    } catch (error) {
        errorHandler(res, error);
    }
}