import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "NeedLink API is running" });
});

app.get("/api/db-check", async (req, res) => {
  try {
    const userCount = await prisma.users.count();
    res.json({ status: "connected", userCount });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ status: "error", message: "Could not reach the database" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
