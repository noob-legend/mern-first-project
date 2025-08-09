import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.mjs";
import mahasiswaRoutes from "./routes/mahasiswa.mjs";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/mahasiswa", mahasiswaRoutes);

// Start server
app.listen(5000, () =>
  console.log("🚀 Server running at http://localhost:5000")
);
