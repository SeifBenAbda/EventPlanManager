import Header from "@/design/organisms/Header";
import { useEffect, useState } from "react";
import { getAllLogs } from "@/services/logService";
import { Log } from "@/models/log.model";

const LogPage = () => {
    const [logs, setLogs] = useState<Log[]>([]);
    useEffect(() => {
        const fetchLogs = async () => {
            const logs = await getAllLogs();
            if (logs) {
                setLogs(logs);
            }
        };
        fetchLogs();
    }, []);
    return (
        <div>
            <Header />
        </div>
    );
}

export default LogPage;