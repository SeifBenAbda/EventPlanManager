import express from "express";
import { createUser } from "../controllers/userControllers";
import { verifyToken } from "../../lib/verifyToken";

const router = express.Router();

router.post("/", verifyToken, createUser);

export default router;