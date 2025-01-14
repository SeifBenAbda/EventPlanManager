import express from "express";
import { 
    getMessagesByTicketId,
    createMessage
} from "../controllers/messageController";
import { verifyToken } from "../../lib/verifyToken";

const router = express.Router();

router.get("/ticket/:ticketId", verifyToken, getMessagesByTicketId);
router.post("/ticket/:ticketId", verifyToken, createMessage);

export default router;