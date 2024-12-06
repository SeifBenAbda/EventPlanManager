import express from "express";
import { 
    createUser,
    deleteUser, 
    getAllUsers
} from "../controllers/userControllers";
import { verifyToken } from "../../lib/verifyToken";

const router = express.Router();

router.get("/", verifyToken, getAllUsers);
router.post("/", verifyToken, createUser);
router.delete("/:userId", verifyToken, deleteUser);

export default router;