import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Notification } from "../entities/Notification";
import { requireAuth } from "../middleware/auth";

const r = Router();

r.get("/", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Notification);
  const list = await repo.find({ where: { user: { id: (req as any).user.id } as any }, order: { createdAt: "DESC" } });
  res.json(list);
});

r.put("/:id/read", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Notification);
  const n = await repo.findOne({ where: { id: req.params.id } });
  if (!n) return res.status(404).json({ error: "not_found" });
  n.read = true;
  await repo.save(n);
  res.json({ ok: true });
});

export default r;
