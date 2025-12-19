import express from "express";
import { updateUsername, updatePassword } from "../controllers/userController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.put("/username", authenticateToken, updateUsername);
router.put("/password", authenticateToken, updatePassword);

export default router;