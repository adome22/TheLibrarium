import express from "express";
import { updateUsername, updatePassword, deleteUserAndData } from "../controllers/userController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.put("/username", authenticateToken, updateUsername);
router.put("/password", authenticateToken, updatePassword);
router.delete("/account", authenticateToken, deleteUserAndData);

export default router;