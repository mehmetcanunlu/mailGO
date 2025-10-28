import { Router } from "express";
import { connectDB } from "../db";
const r = Router();

r.get("/", async (_req, res) => {
  try {
    await connectDB();
    return res.json({ ok: true, ts: Date.now() });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e || "db fail" });
  }
});

export default r;
