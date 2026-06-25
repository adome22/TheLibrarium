import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet"
import cookieParser from "cookie-parser";

import apiRoutes from "./routes/apiRoutes.js";

const app = express();
const PORT = 5000;

// Parses Cookie header and populates req.cookies with an object keyed by the cookie names. Used for auth.
app.use(cookieParser());

// Load environment variables from .env file.
dotenv.config();

// Helmet sets different HTTP headers for security preventing XSS and MIME sniffing, for example.
app.use(helmet());


// Applied globally
const requestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit per IP per windowMs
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

// CORS configuration, allowing only specific frontend origins.
app.use(
  cors({
    origin: [
      "http://localhost:5173", // development
      "https://the-librarium.vercel.app" // Production
    ],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true // Enables cross-origin cookie sharing
  })
);

// Parsing incoming JSON requests.
app.use(express.json());


// Applies the request limiter rate limit globally.
app.use(requestLimiter);

// Applies stricter auth limiter rate limit to login and register routes.
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// Mounts all API routes under /api.
app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Starts the server on specified PORT
app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
