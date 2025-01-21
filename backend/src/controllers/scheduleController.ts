import { Request, Response } from 'express';
import getClientPromise from '../../lib/mongodb';
import { ObjectId } from 'mongodb';
import { generateLog } from '../../lib/generateLog';

const errorHandler = (res: Response, error: unknown) => {
    if (error instanceof Error) {
        res.status(500).json({ status: 500, message: error.message });
    } else {
        res.status(500).json({ status: 500, message: 'Internal server error' });
    }
}

export const getAllSchedules = async (req: Request, res: Response) => {
    if (req.method !== 'GET') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { callerRole } = req.body;
        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/schedules', 'GET', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }

        const schedules = await db.collection('schedules').find().toArray();

        generateLog(db, req.body.callerId, null, '/schedules', 'GET', 200, 'OK');
        res.status(200).json({ status: 200, schedules: schedules });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const getSchedulesById = async (req: Request, res: Response) => {
    if (req.method !== 'GET') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { scheduleId } = req.params;

        if (!scheduleId) {
            generateLog(db, req.body.callerId, null, '/schedules/:scheduleId', 'GET', 400, 'Schedule Id is required');
            res.status(400).json({ status: 400, message: 'Schedule Id is required' });
            return;
        }

        const schedule = await db.collection('schedules').findOne({ _id: new ObjectId(scheduleId) });

        if (!schedule) {
            generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'GET', 404, 'Schedule not found');
            res.status(404).json({ status: 404, message: 'Schedule not found' });
            return;
        }

        generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'GET', 200, 'OK');
        res.status(200).json({ status: 200, schedule: schedule });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const getSchedulesByUserID = async (req: Request, res: Response) => {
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
            generateLog(db, req.body.callerId, null, '/schedules/user/:userId', 'GET', 400, 'User Id is required');
            res.status(400).json({ status: 400, message: 'User Id is required' });
            return;
        }

        const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

        if (!user) {
            generateLog(db, req.body.callerId, new ObjectId(userId), '/schedules/user/:userId', 'GET', 404, 'User not found');
            res.status(404).json({ status: 404, message: 'User not found' });
            return;
        }

        const schedulesOfUser = await db.collection('schedules').find({ participants: new ObjectId(userId) }).toArray();

        generateLog(db, req.body.callerId, new ObjectId(userId), '/schedules/user/:userId', 'GET', 200, 'OK');
        res.status(200).json({ status: 200, schedules: schedulesOfUser });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const createSchedule = async (req: Request, res: Response) => {
    if (req.method !== 'POST') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { participants, title, description, start_time, end_time, location, callerRole } = req.body;
        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/schedules', 'POST', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }
    
        if (!participants || participants.length === 0 || !title || !description || !start_time || !end_time) {
            generateLog(db, req.body.callerId, null, '/schedules', 'POST', 400, 'participants, title, description, start time and end time are required');
            res.status(400).json({ status: 400, message: 'participants, title, description, start time and end time are required' });
            return;
        }

        const participantsArray = []

        for (let i = 0; i < participants.length; i++) {
            const user = await db.collection('users').findOne({ _id: new ObjectId(participants[i]) });
            if (!user) {
                generateLog(db, req.body.callerId, null, '/schedules', 'POST', 404, 'User not found');
                res.status(404).json({ status: 404, message: 'User not found' });
                return;
            }
            delete user.password;
            participantsArray.push(user._id);
        }

        const new_id = new ObjectId();
        const new_title = title;
        const new_description = description;
        const new_start_time = start_time;
        const new_end_time = end_time;
        const new_location = location;
        const created_at = new Date();
        const created_by = new ObjectId(req.body.callerId);

        await db.collection('schedules').insertOne({ _id: new_id, participants: participantsArray, title: new_title, description: new_description, 
                                start_time: new_start_time, end_time: new_end_time, location: new_location, created_at: created_at, created_by: created_by });
        
        generateLog(db, req.body.callerId, new_id, '/schedules', 'POST', 201, 'New schedule created');
        res.status(201).json({ status: 201, schedule: { _id: new_id, participants: participantsArray, title: new_title, description: new_description, 
                                start_time: new_start_time, end_time: new_end_time, location: new_location, created_at: created_at, created_by: created_by } });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const updateSchedule = async (req: Request, res: Response) => {
    if (req.method !== 'PUT') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { scheduleId } = req.params;
        const { participants, title, description, start_time, end_time, location, callerRole} = req.body;
    
        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/schedules/:scheduleId', 'PUT', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }
    
        if (!scheduleId) {
            generateLog(db, req.body.callerId, null, '/schedules/:scheduleId', 'PUT', 400, 'Schedule Id is required');
            res.status(400).json({ status: 400, message: 'Schedule Id is required' });
            return;
        }
    
        if (!participants && !title && !description && !start_time && !end_time && !location) {
            generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'PUT', 400, 'At least one field is required');
            res.status(400).json({ status: 400, message: 'At least one field is required' });
            return;
        }

        const schedule = await db.collection('schedules').findOne({ _id: new ObjectId(scheduleId) });

        const participantsArray = []

        for (let i = 0; i < participants.length; i++) {
            const user = await db.collection('users').findOne({ _id: new ObjectId(participants[i]) });
            if (!user) {
                generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'PUT', 404, 'User not found');
                res.status(404).json({ status: 404, message: 'User not found' });
                return;
            }
            delete user.password;
            participantsArray.push(user._id);
        }

        if (!schedule) {
            generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'PUT', 404, 'Schedule not found');
            res.status(404).json({ status: 404, message: 'Schedule not found' });
            return;
        }

        const updatedSchedule = {
            participants: participantsArray || schedule.participants,
            title: title || schedule.title,
            description : description || schedule.description,
            start_time: start_time || schedule.start_time,
            end_time: end_time || schedule.end_time,
            location: location || schedule.location,
            created_at: schedule.created_at,
            created_by: schedule.created_by
        }

        await db.collection('schedules').updateOne({ _id: new ObjectId(scheduleId) }, { $set: updatedSchedule });

        generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'PUT', 200, 'Schedule updated');
        res.status(200).json({ status: 200, schedule: updatedSchedule });
    } catch (error) {
        errorHandler(res, error);
    }
}

export const deleteSchedule = async (req: Request, res: Response) => {
    if (req.method !== 'DELETE') {
        res.status(405).json({ status: 405, message: 'Method not allowed' });
        return;
    }

    try {
        const client = await getClientPromise();
        const dbName = process.env.NODE_ENV === 'test' ? 'FWE-Project-Test' : 'FWE-Project';
        const db = client.db(dbName);

        const { scheduleId } = req.params;
        const { callerRole } = req.body;
        
        if (callerRole !== 'admin') {
            generateLog(db, req.body.callerId, null, '/schedules/:scheduleId', 'DELETE', 403, 'User is not an admin');
            res.status(403).json({ status: 403, message: 'Forbidden' });
            return;
        }
    
        if (!scheduleId) {
            generateLog(db, req.body.callerId, null, '/schedules/:scheduleId', 'DELETE', 400, 'Schedule Id is required');
            res.status(400).json({ status: 400, message: 'Schedule Id is required' });
            return;
        }

        const schedule = await db.collection('schedules').findOne({ _id: new ObjectId(scheduleId) });

        if (!schedule) {
            generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'DELETE', 404, 'Schedule not found');
            res.status(404).json({ status: 404, message: 'Schedule not found' });
            return;
        }

        await db.collection('schedules').deleteOne({ _id: new ObjectId(scheduleId) });

        generateLog(db, req.body.callerId, new ObjectId(scheduleId), '/schedules/:scheduleId', 'DELETE', 204, 'Schedule deleted');
        res.status(204).json({});
    } catch (error) {
        errorHandler(res, error);
    }
}