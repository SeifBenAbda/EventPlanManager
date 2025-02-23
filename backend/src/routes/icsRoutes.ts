import express from "express";
import { verifyICSToken } from "../../lib/verifyICSToken";
import { generateICS } from "../controllers/icsController";

const router = express.Router();

router.get("/generateics", verifyICSToken, generateICS);
  
export default router;