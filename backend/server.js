import express from "express";
import authRoutes from "./routes/auth.route.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config(); 
const app = express();

// Middleware to parse incoming request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route setup
app.use("/api/auth", authRoutes);

// Start server
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server connected to port ${process.env.PORT || 3000}`);
  connectDB()
});
