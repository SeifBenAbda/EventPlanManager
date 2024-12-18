import express from "express";
import getClientPromise from "../lib/mongodb";
import cors from "cors";
import authRoutes from "../src/routes/authRoutes";
import userRoutes from "../src/routes/userRoutes";
import scheduleRoutes from "../src/routes/scheduleRoutes"

const app = express();
const PORT = 4001;

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/schedules",scheduleRoutes);

app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.listen(PORT, async () => {
    const client = await getClientPromise();
    client.db("FWE-Project");

    console.log(`Server running on http://localhost:${PORT} for testing`);
});

export default app;