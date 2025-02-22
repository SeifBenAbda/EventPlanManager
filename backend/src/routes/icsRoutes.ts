import express from "express";
import { verifyToken } from "../../lib/verifyToken";
import { generateICS } from "../controllers/icsController";

const router = express.Router();

router.get("/generateics", verifyToken, generateICS);
  
export default router;