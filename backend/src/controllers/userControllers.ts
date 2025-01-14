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

export const getAllUsers = async (req: Request, res: Response) => {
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
        const users = await db.collection('users').find().toArray();
        for (const user of users) {
            delete user.password;
        }
        res.status(200).json({ status: 200, users: users });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const getUserById = async (req: Request, res: Response) => {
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

        delete user.password;
        res.status(200).json({ status: 200, user: user });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const createUser = async (req: Request, res: Response) => {
    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { username, password, role, callerRole } = req.body;
    if (callerRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

    if (!username || !password || !role) {
        res.status(400).json({ status: 400, message: 'Username, password and role are required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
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

export const updateUser = async (req: Request, res: Response) => {
    if (req.method !== 'PUT') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { userId } = req.params;
    const { username, password, role, callerRole } = req.body;

    if (callerRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

    if (!userId) {
        res.status(400).json({ status: 400, message: 'User Id is required' });
        return;
    }

    if (!username && !password && !role) {
        res.status(400).json({ status: 400, message: 'At least one field is required' });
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

        const updatedUser = {
            username: username || user.username,
            password: password ? bcrypt.hashSync(password, 12) : user.password,
            role: role || user.role,
            created_at: user.created_at
        }

        await db.collection('users').updateOne({ _id: new ObjectId(userId) }, { $set: updatedUser });
        res.status(200).json({ status: 200, user: { _id: new ObjectId(userId) , username: username, role: role , created_at: user.created_at} });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    if (req.method !== 'DELETE') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { userId } = req.params;
    const { callerRole } = req.body;
    
    if (callerRole !== 'admin') {
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return;
    }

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

        await db.collection('users').deleteOne({ _id: new ObjectId(userId) });
        res.status(204).json({});
    } catch (error) {
        errorHandler(res, error);
    }
}