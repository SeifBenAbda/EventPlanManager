import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import dotenv from 'dotenv';

dotenv.config();

const errorHandler = (res: Response, error: unknown) => {
    if (error instanceof Error) {
        res.status(500).json({ status: 500, message: error.message });
    } else {
        res.status(500).json({ status: 500, message: 'Internal server error' });
    }
}

export const getAllLogs = async (req: Request, res: Response) => {
    if (req.method !== 'GET') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    const { callerRole } = req.body;

    if (callerRole !== 'admin') {
        console.log(callerRole);
        res.status(403).json({ status: 403, message: 'Forbidden' });
        return
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const logs = await db.collection('logs').find().sort({ timestamp: -1 }).limit(1000).toArray();

        res.status(200).json({ status: 200, logs: logs });
    } catch (error) {
        errorHandler(res, error);
    }
}
