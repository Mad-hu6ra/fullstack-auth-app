import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js"; // ✅ NEW IMPORT

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// ROUTES
app.use("/api/auth", authRoutes); // existing route
app.use("/api/attendance", attendanceRoutes); // ✅ NEW ROUTE

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
