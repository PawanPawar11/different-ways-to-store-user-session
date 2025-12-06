import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config({ quiet: true });

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/health", (req, res) => {
  res.json({ message: "Server is up and running!" });
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
