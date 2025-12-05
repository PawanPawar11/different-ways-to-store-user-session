import express from "express";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const app = express();

app.get("/health", (req, res) => {
  res.json({ message: "Server is up and running!" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
