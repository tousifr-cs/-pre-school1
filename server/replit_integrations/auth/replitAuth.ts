import type { Express, RequestHandler } from "express";
import admin from "firebase-admin";
import { authStorage } from "./storage";

if (!admin.apps.length) {
  admin.initializeApp({
    projectId: "pre-school-e1908",
  });
}

export function getSession() {
  return (_req: any, _res: any, next: any) => next();
}

export async function setupAuth(app: Express) {
  app.use(async (req: any, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return next();
    }

    try {
      const token = authHeader.split("Bearer ")[1];
      const decoded = await admin.auth().verifyIdToken(token);

      await authStorage.upsertUser({
        id: decoded.uid,
        email: decoded.email ?? null,
        firstName: decoded.name?.split(" ")[0] ?? null,
        lastName: decoded.name?.split(" ").slice(1).join(" ") ?? null,
        profileImageUrl: decoded.picture ?? null,
      });

      req.user = {
        claims: { sub: decoded.uid },
        expires_at: decoded.exp,
      };
      req.isAuthenticated = () => true;
    } catch {
      // Invalid token — continue as unauthenticated
    }

    next();
  });

  app.get("/api/login", (_req, res) => res.redirect("/auth"));
  app.get("/api/logout", (_req, res) => res.redirect("/"));
}

export const isAuthenticated: RequestHandler = (req, res, next) => {
  if ((req as any).user?.claims?.sub) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
};
