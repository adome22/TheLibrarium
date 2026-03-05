import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet"

import apiRoutes from "./routes/apiRoutes.js";

const app = express();
const PORT = 5000;

dotenv.config();

app.use(helmet());

// Applied globally
const requestLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 15 minutes
  max: 100, // Limit per IP per windowMs
  message: { error: "Too many requests, please try again later."},
  standardHeaders: true,
  legacyHeaders: false,
});

// Applied for auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit per IP per windowMs
  message: { error: "Too many authentication attemps, please try again later."},
  standardHeaders: true,
  legacyHeaders: false,
})

app.use(requestLimiter);


app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://the-librarium.vercel.app"
    ],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

app.use('/api/login', authLimiter);
app.use('/api/register', authLimiter);

app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
