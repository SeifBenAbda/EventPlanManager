import express from "express";
import getClientPromise from "../lib/mongodb";
const app = express();
const PORT = 4000;

app.use(express.json());
app.listen(PORT, async () => {
    const client = await getClientPromise();
    client.db("FWE-Project");

    console.log(`Server running on http://localhost:${PORT}`);
});
