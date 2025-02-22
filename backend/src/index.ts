import express from "express";
import getClientPromise from "../lib/mongodb";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import scheduleRoutes from "./routes/scheduleRoutes";
import ticketRoutes from "./routes/ticketRoutes";
import messageRoutes from "./routes/messageRoutes";
import logRoutes from "./routes/logRoutes";
import http from "http";
import { initializeSocket } from "../lib/socket";
import icsRoutes from "./routes/icsRoutes";

const PORT = 4000;
const app = express();
const server = http.createServer(app);
initializeSocket(server);

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/schedules",scheduleRoutes);
app.use("/tickets",ticketRoutes);
app.use("/messages",messageRoutes);
app.use("/logs",logRoutes);
app.use("/ics", icsRoutes);

server.listen(PORT, async () => {
    const client = await getClientPromise();
    client.db("FWE-Project");

    console.log(`Server running on http://localhost:${PORT}`);
});