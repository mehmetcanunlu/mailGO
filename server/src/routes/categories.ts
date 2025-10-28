import { Router } from "express";
import { z } from "zod";
import { Category } from "../models/Category";
const r = Router();

r.get("/", async (_req, res) => {
  const items = await Category.find().sort({ createdAt: -1 }).lean();
  res.json({ ok: true, data: items });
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
    res.status(400).json({
      ok: false,
      error: e ?? "create failed",
    });
  }
});

export default r;
