import express from "express";
import { getBooks, getBookByISBN } from "../controllers/booksController.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/:isbn", getBookByISBN);

export default router;