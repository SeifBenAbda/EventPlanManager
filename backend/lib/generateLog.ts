import { Db, ObjectId } from 'mongodb';

export function generateLog(
    db: Db,
    user_id: ObjectId,
    target_id: ObjectId | null,
    endpoint: string,
    http_method: string,
    http_status: number,
    response: string
) {
    db.collection('logs').insertOne({
        timestamp: new Date(),
        user_id,
        target_id,
        endpoint,
        http_method,
        http_status,
        response
    });
}