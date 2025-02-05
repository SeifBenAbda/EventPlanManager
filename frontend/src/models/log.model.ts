export interface Log {
    _id: string;
    timestamp: Date;
    user_id: string;
    target_id: string | null;
    endpoint: string;
    http_method: string;
    http_status: string;
    response: string;
}