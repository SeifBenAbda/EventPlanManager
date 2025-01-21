import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcrypt';
import { generateLog } from '../../lib/generateLog';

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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        if (req.body.callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/users', 'GET', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }

        const users = await db.collection('users').find().toArray();
        for (const user of users) {
            delete user.password;
        }
        generateLog(db, req.body.callerId, null, '/users', 'GET', 200, 'OK');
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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        if (!userId) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'GET', 400, 'userId field is required');
            res.status(400).json({ status: 400, message: 'User Id is required' });
            return;
        }

        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

        if (!user) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'GET', 404, 'User not found');
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        delete user.password;
        generateLog(db, req.body.callerId, new ObjectId(userId), '/users/:userId', 'GET', 200, 'OK');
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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/users', 'POST', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }
    
        if (!username || !password || !role) {
            generateLog(db, req.body.callerId, null, '/users', 'POST', 400, 'Username, password and role are required');
            res.status(400).json({ status: 400, message: 'Username, password and role are required' });
            return;
        }

        const user = await db.collection('users').findOne({ username });

        if (user) {
            generateLog(db, req.body.callerId, null, '/users', 'POST', 409, 'User already exists');
            res.status(409).json({ status: 409, message: 'User already exists' });
            return;
        }

        const new_username = username
        const new_password = bcrypt.hashSync(req.body.password, 12);
        const new_role = role;
        const new_id = new ObjectId();
        const created_at = new Date();

        generateLog(db, req.body.callerId, new_id, '/users', 'POST', 201, 'New user created');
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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'PUT', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }
    
        if (!userId) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'PUT', 400, 'User Id is required');
            res.status(400).json({ status: 400, message: 'User Id is required' });
            return;
        }
    
        if (!username && !password && !role) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'PUT', 400, 'At least one field is required');
            res.status(400).json({ status: 400, message: 'At least one field is required' });
            return;
        }

        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

        if (!user) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'PUT', 404, 'User not found');
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        const updatedUser = {
            username: username || user.username,
            password: password ? bcrypt.hashSync(password, 12) : user.password,
            role: role || user.role,
            created_at: user.created_at
        }

        generateLog(db, req.body.callerId, new ObjectId(userId), '/users/:userId', 'PUT', 200, 'User updated');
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

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
            
        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'DELETE', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }

        if (!userId) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'DELETE', 400, 'Missing userId field');
            res.status(400).json({ status: 400, message: 'User Id is required' });
            return;
        }

        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

        if (!user) {
            generateLog(db, req.body.callerId, null, '/users/:userId', 'DELETE', 404, 'User not found');
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        generateLog(db, req.body.callerId, new ObjectId(userId), '/users/:userId', 'DELETE', 204, 'User deleted');
        await db.collection('users').deleteOne({ _id: new ObjectId(userId) });
        res.status(204).json({});
    } catch (error) {
        errorHandler(res, error);
    }
}