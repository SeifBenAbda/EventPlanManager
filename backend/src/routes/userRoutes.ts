import express from "express";
import { 
    createUser,
    deleteUser, 
    getAllUsers,
    getUserById,
    updateUser
} from "../controllers/userControllers";
import { verifyToken } from "../../lib/verifyToken";

const router = express.Router();

router.get("/", verifyToken, getAllUsers);
router.get("/:userId", verifyToken, getUserById);
router.post("/", verifyToken, createUser);
router.delete("/:userId", verifyToken, deleteUser);
router.put("/:userId", verifyToken, updateUser);

export default router;