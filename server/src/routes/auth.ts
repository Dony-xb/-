import { Router } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";
import { Role } from "../entities/Role";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

const r = Router();

r.post("/register", async (req, res) => {
  const { email, phone, password, name } = req.body || {};
  if (!password || (!email && !phone)) return res.status(400).json({ error: "invalid" });
  const repo = AppDataSource.getRepository(User);
  const exists = await repo.findOne({ where: [{ email }, { phone }] });
  if (exists) return res.status(409).json({ error: "exists" });
  const hash = await bcrypt.hash(password, 10);
  const roleRepo = AppDataSource.getRepository(Role);
  let editor = await roleRepo.findOne({ where: { name: "editor" } });
  if (!editor) {
    editor = roleRepo.create({ name: "editor" });
    await roleRepo.save(editor);
  }
  const u = repo.create({ email: email || null, phone: phone || null, passwordHash: hash, name: name || null, roles: [editor] });
  await repo.save(u);
  res.json({ id: u.id });
});

r.post("/login", async (req, res) => {
  const { account, password } = req.body || {};
  if (!account || !password) return res.status(400).json({ error: "invalid" });
  const repo = AppDataSource.getRepository(User);
  const u = await repo.findOne({ where: [{ email: account }, { phone: account }], relations: { roles: true } });
  if (!u) return res.status(401).json({ error: "unauthorized" });
  const ok = await bcrypt.compare(password, u.passwordHash);
  if (!ok) return res.status(401).json({ error: "unauthorized" });
  const roles = (u.roles || []).map(x => x.name);
  const access = jwt.sign({ id: u.id, roles }, env.jwtSecret, { expiresIn: "15m" });
  const refresh = jwt.sign({ id: u.id, roles }, env.jwtRefreshSecret, { expiresIn: "7d" });
  res.json({ access, refresh });
});

r.post("/refresh", async (req, res) => {
  const { token } = req.body || {};
  if (!token) return res.status(400).json({ error: "invalid" });
  try {
    const p = jwt.verify(token, env.jwtRefreshSecret) as any;
    const access = jwt.sign({ id: p.id, roles: p.roles }, env.jwtSecret, { expiresIn: "15m" });
    res.json({ access });
  } catch {
    res.status(401).json({ error: "unauthorized" });
  }
});

export default r;
