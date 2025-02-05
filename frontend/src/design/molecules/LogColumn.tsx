import { Log } from "@/models/log.model"
import { ColumnDef } from "@tanstack/react-table"

export const columns: ColumnDef<Log, any>[] = [
    {
        accessorKey: "timestamp",
        header: "Timestamp",
    },
    {
        accessorKey: "user_id",
        header: "User ID",
    },
    {
        accessorKey: "target_id",
        header: "Target ID",
    },
    {
        accessorKey: "endpoint",
        header: "Endpoint",
    },
    {
        accessorKey: "http_method",
        header: "HTTP Method",
    },
    {
        accessorKey: "http_status",
        header: "HTTP Status",
    },
    {
        accessorKey: "response",
        header: "Response",
    },
]