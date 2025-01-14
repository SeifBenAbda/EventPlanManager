import express from "express";
import authRoutes from "../src/routes/authRoutes";
import userRoutes from "../src/routes/userRoutes";
import scheduleRoutes from "../src/routes/scheduleRoutes"
import ticketRoutes from "../src/routes/ticketRoutes"


const app = express();

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/schedules",scheduleRoutes);
app.use("/tickets",ticketRoutes);

export default app;