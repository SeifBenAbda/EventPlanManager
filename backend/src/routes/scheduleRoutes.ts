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

const router = express.Router();

router.get("/", verifyToken, getAllSchedules);
router.get("/:scheduleId", verifyToken, getSchedulesById);
router.get("/user/:userId", verifyToken, getSchedulesByUserID);
router.post("/", verifyToken, createSchedule);
router.delete("/:scheduleId", verifyToken, deleteSchedule);
router.put("/:scheduleId", verifyToken, updateSchedule);
  
export default router;