import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Comment } from "../entities/Comment";
import { requireAuth } from "../middleware/auth";

const r = Router();

r.post("/", requireAuth, async (req, res) => {
  const { docId, content, range } = req.body || {};
  if (!docId || !content) return res.status(400).json({ error: "invalid" });
  const repo = AppDataSource.getRepository(Comment);
  const c = repo.create({ doc: { id: docId } as any, author: { id: (req as any).user.id } as any, content, range: range || null });
  await repo.save(c);
  res.json(c);
});

r.get("/", requireAuth, async (req, res) => {
  const { docId } = req.query as any;
  const repo = AppDataSource.getRepository(Comment);
  const list = await repo.find({ where: docId ? { doc: { id: docId } as any } : {}, order: { createdAt: "DESC" } });
  res.json(list);
});

r.delete("/:id", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Comment);
  const c = await repo.findOne({ where: { id: req.params.id } });
  if (!c) return res.status(404).json({ error: "not_found" });
  await repo.remove(c);
  res.json({ ok: true });
});

export default r;
