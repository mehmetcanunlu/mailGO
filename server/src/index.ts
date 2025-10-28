import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db";
import health from "./routes/health";
import categories from "./routes/categories";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
connectDB()
  .then(() => console.log("MongoDB connected"))
  .catch(console.error);

app.use("/api/health", health);
app.use("/api/categories", categories);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`API on http://localhost:${port}`));
