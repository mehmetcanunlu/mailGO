import { Router } from "express";
import { z } from "zod";
import mongoose from "mongoose";
import { Category } from "../models/Category";
const r = Router();

r.get("/", async (_req, res) => {
  try {
    // Check if mongoose is connected
    if (mongoose.connection.readyState !== 1) {
      // Return empty array if DB is not connected (graceful degradation)
      return res.json({ ok: true, data: [] });
    }
    
    const items = await Category.find().sort({ createdAt: -1 }).lean();
    res.json({ ok: true, data: items });
  } catch (e) {
    // If it's a connection timeout, return empty array
    const error = e instanceof Error ? e.message : "Unknown error";
    if (error.includes("buffering timed out") || error.includes("connection")) {
      return res.json({ ok: true, data: [] });
    }
    
    res.status(500).json({
      ok: false,
      error: error,
    });
  }
});

r.post("/", async (req, res) => {
  try {
    const dto = z
      .object({
        name: z.string().min(1),
        description: z.string().optional(),
      })
      .parse(req.body);

    const doc = await Category.create({
      name: dto.name.trim(),
      description: dto.description ?? "",
    });

    res.status(201).json({ ok: true, data: doc });
  } catch (e) {
    const errorMessage =
      e instanceof Error ? e.message : "create failed";
    res.status(400).json({
      ok: false,
      error: errorMessage,
    });
  }
});

export default r;
