import { Log } from "@/models/log.model";

const API_URL = import.meta.env.VITE_API_URL;

export const getAllLogs = async () => {
    try {
        const response = await fetch(`${API_URL}/logs/`, {
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch logs: ${response.statusText}`);
        }
        const data = await response.json();
        const logs: Log[] = [];
        for (const log of data.logs) {
            const _log: Log = {
                _id: log._id,
                timestamp: new Date(log.timestamp).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                }),
                user_id: log.user_id,
                target_id: log.target_id,
                endpoint: log.endpoint,
                http_method: log.http_method,
                http_status: log.http_status,
                response: log.response
            };
            logs.push(_log);
        }
        return logs;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error fetching logs:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }
    }
}