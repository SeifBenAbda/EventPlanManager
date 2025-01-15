import express from "express";
import { 
    getAllTickets,
    getTicketsByUserId,
    createTicket,
    updateTicket
} from "../controllers/ticketController";
import { verifyToken } from "../../lib/verifyToken";

const router = express.Router();

router.get("/", verifyToken, getAllTickets);
router.get("/user/:userId", verifyToken, getTicketsByUserId);
router.post("/", verifyToken, createTicket);
router.put("/:ticketId", verifyToken, updateTicket);

export default router;