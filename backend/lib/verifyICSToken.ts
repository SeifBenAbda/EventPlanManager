import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const verifyICSToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        // Get token from query params
        const token = req.query.token as string;

        if (token) {
            // Verify the token using the secret
            const user = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload;
            req.body.callerRole = user.role;
            req.body.callerId = user.id;
            return next();  // Proceed to the next middleware or controller
        } else {
            res.status(401).json({ message: 'Unauthorized, token missing for ICS' });
        }
    } catch (error) {
        res.status(401).json({ message: 'Unauthorized, token verification failed for ICS' });
    }
};
