import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import apiRoutes from "./routes/apiRoutes.js";

const app = express();
const PORT = 5000;

dotenv.config();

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

app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
