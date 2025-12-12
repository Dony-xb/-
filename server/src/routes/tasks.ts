import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Task } from "../entities/Task";
import { requireAuth } from "../middleware/auth";

const r = Router();

r.post("/", requireAuth, async (req, res) => {
  const { docId, title, assigneeId, dueAt } = req.body || {};
  if (!docId || !title) return res.status(400).json({ error: "invalid" });
  const repo = AppDataSource.getRepository(Task);
  const t = repo.create({ doc: { id: docId } as any, title, assignee: assigneeId ? ({ id: assigneeId } as any) : null, dueAt: dueAt ? new Date(dueAt) : null });
  await repo.save(t);
  res.json(t);
});

r.get("/", requireAuth, async (req, res) => {
  const { docId } = req.query as any;
  const repo = AppDataSource.getRepository(Task);
  const list = await repo.find({ where: docId ? { doc: { id: docId } as any } : {}, order: { updatedAt: "DESC" } });
  res.json(list);
});

r.put("/:id", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Task);
  const t = await repo.findOne({ where: { id: req.params.id } });
  if (!t) return res.status(404).json({ error: "not_found" });
  const { title, status, assigneeId, dueAt } = req.body || {};
  if (title != null) t.title = title;
  if (status != null) t.status = status;
  if (assigneeId != null) (t as any).assignee = { id: assigneeId };
  if (dueAt != null) t.dueAt = dueAt ? new Date(dueAt) : null;
  await repo.save(t);
  res.json(t);
});

r.delete("/:id", requireAuth, async (req, res) => {
  const repo = AppDataSource.getRepository(Task);
  const t = await repo.findOne({ where: { id: req.params.id } });
  if (!t) return res.status(404).json({ error: "not_found" });
  await repo.remove(t);
  res.json({ ok: true });
});

export default r;
