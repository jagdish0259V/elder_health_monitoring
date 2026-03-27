import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./src/db/db.js";

import authRoutes from "./src/routes/auth.routes.js";
import healthRoutes from "./src/routes/health.routes.js";
import alertRoutes from "./src/routes/alert.routes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api", healthRoutes);
app.use("/api", alertRoutes);

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));