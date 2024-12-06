import express from "express";
import { 
    createUser,
    deleteUser
} from "../controllers/userControllers";
import { verifyToken } from "../../lib/verifyToken";

const router = express.Router();

router.post("/", verifyToken, createUser);
router.delete("/:userId", verifyToken, deleteUser);

export default router;