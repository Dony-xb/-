import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Doc } from "../entities/Doc";
import { requireAuth } from "../middleware/auth";

const r = Router();

r.post("/", requireAuth, async (req, res) => {
  const { title, content } = req.body || {};
  if (!title) return res.status(400).json({ error: "invalid" });
  const repo = AppDataSource.getRepository(Doc);
  const d = repo.create({ title, content: content || {}, owner: { id: (req as any).user.id } as any });
  await repo.save(d);
  res.json(d);
});

r.get("/", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Doc);
  const list = await repo.find({ order: { updatedAt: "DESC" } });
  res.json(list);
});

r.get("/:id", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Doc);
  const d = await repo.findOne({ where: { id: req.params.id } });
  if (!d) return res.status(404).json({ error: "not_found" });
  res.json(d);
});

r.put("/:id", requireAuth, async (req, res) => {
  const { title, content } = req.body || {};
  const repo = AppDataSource.getRepository(Doc);
  const d = await repo.findOne({ where: { id: req.params.id } });
  if (!d) return res.status(404).json({ error: "not_found" });
  d.title = title ?? d.title;
  d.content = content ?? d.content;
  await repo.save(d);
  res.json(d);
});

r.delete("/:id", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Doc);
  const d = await repo.findOne({ where: { id: req.params.id } });
  if (!d) return res.status(404).json({ error: "not_found" });
  await repo.remove(d);
  res.json({ ok: true });
});

export default r;
