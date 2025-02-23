import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { serialize } from 'cookie';
import dotenv from 'dotenv';
import { generateLog } from '../../lib/generateLog';

dotenv.config();

const errorHandler = (res: Response, error: unknown) => {
    if (error instanceof Error) {
        res.status(500).json({ status: 500, message: error.message });
    } else {
        res.status(500).json({ status: 500, message: 'Internal server error' });
    }
}

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const JWT_SECRET = process.env.JWT_SECRET as string;

    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    if (!username || !password) {
        res.status(400).json({ status: 400, message: 'Username and password are required' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);
        const user = await db.collection('users').findOne({ username });

        if (!user) {
            res.status(401).json({ status: 401, message: 'Invalid username or password' });
            return;
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            res.status(401).json({ status: 401, message: 'Invalid username or password' });
            return;
        }

        const token = jwt.sign(
            { username: user.username, role: user.role, id: user._id, iat: Date.now() }, 
            JWT_SECRET, { expiresIn: '6h' }
        );

        res.setHeader('Set-Cookie', serialize('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 3600,
            path: '/'
        }));
        generateLog(db, user._id, null, '/auth/login', 'POST', 200, 'Successfully logged in');
        res.status(200).json({ status: 200, _id: user._id, token: token });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const logout = async (req: Request, res: Response) => {
    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    } else {
        res.setHeader('Set-Cookie', serialize('token', '', {
            httpOnly: true,
            secure: true,
            expires: new Date(0),
            path: '/'
        }));
        res.status(200).json({ status: 200, message: 'Logged out' });
    }
}