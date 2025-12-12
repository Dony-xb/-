import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export type AuthUser = { id: string; roles: string[] };

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const h = req.headers.authorization || "";
  const t = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!t) return res.status(401).json({ error: "unauthorized" });
  try {
    const p = jwt.verify(t, env.jwtSecret) as AuthUser;
    (req as any).user = p;
    next();
  } catch {
    res.status(401).json({ error: "unauthorized" });
  }
}

export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const u = (req as any).user as AuthUser | undefined;
    if (!u) return res.status(401).json({ error: "unauthorized" });
    if (!u.roles.includes(role)) return res.status(403).json({ error: "forbidden" });
    next();
  };
}
