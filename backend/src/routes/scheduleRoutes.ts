import express from "express";
import { 
    getAllSchedules,
    getSchedulesById,
    getSchedulesByUserID,
    updateSchedule,
    deleteSchedule,
    createSchedule
} from "../controllers/scheduleController";
import { verifyToken } from "../../lib/verifyToken";
import { generateICS } from "../controllers/icsController";

const router = express.Router();

router.get("/", verifyToken, getAllSchedules);
router.get("/:scheduleId", verifyToken, getSchedulesById);
router.get("/user/:userId", verifyToken, getSchedulesByUserID);
router.post("/", verifyToken, createSchedule);
router.delete("/:scheduleId", verifyToken, deleteSchedule);
router.put("/:scheduleId", verifyToken, updateSchedule);
router.get("/ics", verifyToken, (req, res) => {
    console.log("ICS"); // You should see this log when the route is hit
    res.send("ICS route hit!");
  });
  
export default router;