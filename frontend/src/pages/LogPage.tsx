import Header from "@/design/organisms/Header";
import { useEffect, useState } from "react";
import { getAllLogs } from "@/services/logService";
import { Log } from "@/models/log.model";
import { columns } from "@/design/molecules/LogColumn";
import { LogTable } from "@/design/organisms/LogTable";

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
            <LogTable columns={columns} data={logs} />
        </div>
    );
}

export default LogPage;