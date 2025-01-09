import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { parse } from 'cookie';

dotenv.config();

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    try {
        let user = null;
        const { token } = parse(req.headers.cookie || '');
        if (token) {
            user = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload;
            req.body.callerRole = user.role;
            req.body.callerId = user.id;
            return next();
            
        } else {
            res.status(401).json({ message: 'Unauthorized' });
        }
    } catch (error) {
        res.status(401).json({ message: 'Unauthorized' });
    }
}