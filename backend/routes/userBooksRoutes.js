import express from "express";
import {
  getUserBooks,
  getUserBookByISBN,
  addUserBook,
  deleteUserBook,
} from "../controllers/userBooksController.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authenticateToken, getUserBooks);
router.get("/:isbn", authenticateToken, getUserBookByISBN);
router.post("/:isbn", authenticateToken, addUserBook);
router.delete("/:isbn", authenticateToken, deleteUserBook);

export default router;
