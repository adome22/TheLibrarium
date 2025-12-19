import express from "express";
import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
import booksRoutes from "./booksRoutes.js";
import userBooksRoutes from "./userBooksRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/books", booksRoutes);
router.use("/user/books", userBooksRoutes);

export default router;