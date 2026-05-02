import { Router } from "express";
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync, mkdirSync } from "fs";
import path from "path";
import crypto from "crypto";
import multer from "multer";

const router = Router();

// ---- Paths ----
const CONTENT_PATH = path.resolve(process.cwd(), "..", "naidu-photography", "public", "content.json");
const ADMIN_PATH = path.resolve(process.cwd(), "data", "admin.json");
const UPLOADS_DIR = path.resolve(process.cwd(), "..", "naidu-photography", "public", "img", "uploads");

if (!existsSync(UPLOADS_DIR)) mkdirSync(UPLOADS_DIR, { recursive: true });

// ---- Multer setup ----
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + "-" + crypto.randomBytes(4).toString("hex") + ext);
  },
});
const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });

// ---- Session store (in-memory) ----
const activeSessions = new Set<string>();

// ---- Helpers ----
function readContent() {
  return JSON.parse(readFileSync(CONTENT_PATH, "utf-8"));
}
function writeContent(data: Record<string, unknown>) {
  writeFileSync(CONTENT_PATH, JSON.stringify(data, null, 2), "utf-8");
}
function readAdmin() {
  return JSON.parse(readFileSync(ADMIN_PATH, "utf-8"));
}
function writeAdmin(data: Record<string, unknown>) {
  writeFileSync(ADMIN_PATH, JSON.stringify(data, null, 2), "utf-8");
}
function genId() {
  return crypto.randomBytes(6).toString("hex");
}
function isAuth(req: import("express").Request): boolean {
  const token = (req.cookies as Record<string, string>)?.admin_token;
  return !!token && activeSessions.has(token);
}
function authMiddleware(
  req: import("express").Request,
  res: import("express").Response,
  next: import("express").NextFunction,
) {
  if (!isAuth(req)) {
    res.status(401).json({ success: false, error: "Unauthorized" });
    return;
  }
  next();
}

// ---- AUTH ----
router.post("/login", (req, res) => {
  const { password } = req.body as { password: string };
  const admin = readAdmin();
  if (!password || password !== admin.password) {
    res.status(401).json({ success: false, error: "Incorrect password" });
    return;
  }
  const token = crypto.randomBytes(32).toString("hex");
  activeSessions.add(token);
  res.cookie("admin_token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });
  res.json({ success: true });
});

router.get("/check-auth", (req, res) => {
  res.json({ authenticated: isAuth(req) });
});

router.post("/logout", (req, res) => {
  const token = (req.cookies as Record<string, string>)?.admin_token;
  if (token) activeSessions.delete(token);
  res.clearCookie("admin_token");
  res.json({ success: true });
});

router.post("/change-password", authMiddleware, (req, res) => {
  const { currentPassword, newPassword } = req.body as { currentPassword: string; newPassword: string };
  const admin = readAdmin();
  if (currentPassword !== admin.password) {
    res.status(401).json({ success: false, error: "Current password is incorrect" });
    return;
  }
  if (!newPassword || newPassword.length < 6) {
    res.status(400).json({ success: false, error: "New password must be at least 6 characters" });
    return;
  }
  writeAdmin({ password: newPassword });
  res.json({ success: true });
});

// ---- PORTFOLIO ----
router.get("/portfolio", authMiddleware, (req, res) => {
  const content = readContent();
  res.json(content.portfolio || []);
});

router.post("/portfolio", authMiddleware, (req, res) => {
  const content = readContent();
  const { category, title, link, thumbnail } = req.body as {
    category: string; title: string; link: string; thumbnail?: string;
  };
  if (!title || !link) { res.status(400).json({ success: false, error: "Title and link required" }); return; }
  const item = { id: genId(), category, title, link, thumbnail: thumbnail || "" };
  content.portfolio = [...(content.portfolio || []), item];
  writeContent(content);
  res.json({ success: true, item });
});

router.put("/portfolio/:id", authMiddleware, (req, res) => {
  const content = readContent();
  const idx = (content.portfolio || []).findIndex((p: { id: string }) => p.id === req.params.id);
  if (idx === -1) { res.status(404).json({ success: false, error: "Not found" }); return; }
  content.portfolio[idx] = { ...content.portfolio[idx], ...req.body };
  writeContent(content);
  res.json({ success: true });
});

router.delete("/portfolio/:id", authMiddleware, (req, res) => {
  const content = readContent();
  content.portfolio = (content.portfolio || []).filter((p: { id: string }) => p.id !== req.params.id);
  writeContent(content);
  res.json({ success: true });
});

// ---- LATEST POSTS ----
router.post("/latest-posts", authMiddleware, (req, res) => {
  const content = readContent();
  const item = { id: genId(), ...req.body };
  content.latestPosts = [...(content.latestPosts || []), item];
  writeContent(content);
  res.json({ success: true, item });
});

router.put("/latest-posts/:id", authMiddleware, (req, res) => {
  const content = readContent();
  const idx = (content.latestPosts || []).findIndex((p: { id: string }) => p.id === req.params.id);
  if (idx === -1) { res.status(404).json({ success: false, error: "Not found" }); return; }
  content.latestPosts[idx] = { ...content.latestPosts[idx], ...req.body };
  writeContent(content);
  res.json({ success: true });
});

router.delete("/latest-posts/:id", authMiddleware, (req, res) => {
  const content = readContent();
  content.latestPosts = (content.latestPosts || []).filter((p: { id: string }) => p.id !== req.params.id);
  writeContent(content);
  res.json({ success: true });
});

// ---- SERVICES ----
router.post("/services", authMiddleware, (req, res) => {
  const content = readContent();
  const item = { id: genId(), ...req.body };
  content.services = [...(content.services || []), item];
  writeContent(content);
  res.json({ success: true, item });
});

router.put("/services/:id", authMiddleware, (req, res) => {
  const content = readContent();
  const idx = (content.services || []).findIndex((s: { id: string }) => s.id === req.params.id);
  if (idx === -1) { res.status(404).json({ success: false, error: "Not found" }); return; }
  content.services[idx] = { ...content.services[idx], ...req.body };
  writeContent(content);
  res.json({ success: true });
});

router.delete("/services/:id", authMiddleware, (req, res) => {
  const content = readContent();
  content.services = (content.services || []).filter((s: { id: string }) => s.id !== req.params.id);
  writeContent(content);
  res.json({ success: true });
});

// ---- TEAM ----
router.post("/team", authMiddleware, (req, res) => {
  const content = readContent();
  const item = { id: genId(), ...req.body };
  content.team = [...(content.team || []), item];
  writeContent(content);
  res.json({ success: true, item });
});

router.put("/team/:id", authMiddleware, (req, res) => {
  const content = readContent();
  const idx = (content.team || []).findIndex((t: { id: string }) => t.id === req.params.id);
  if (idx === -1) { res.status(404).json({ success: false, error: "Not found" }); return; }
  content.team[idx] = { ...content.team[idx], ...req.body };
  writeContent(content);
  res.json({ success: true });
});

router.delete("/team/:id", authMiddleware, (req, res) => {
  const content = readContent();
  content.team = (content.team || []).filter((t: { id: string }) => t.id !== req.params.id);
  writeContent(content);
  res.json({ success: true });
});

// ---- REVIEWS ----
router.post("/reviews", authMiddleware, (req, res) => {
  const content = readContent();
  const item = { id: genId(), ...req.body };
  content.reviews = [...(content.reviews || []), item];
  writeContent(content);
  res.json({ success: true, item });
});

router.put("/reviews/:id", authMiddleware, (req, res) => {
  const content = readContent();
  const idx = (content.reviews || []).findIndex((r: { id: string }) => r.id === req.params.id);
  if (idx === -1) { res.status(404).json({ success: false, error: "Not found" }); return; }
  content.reviews[idx] = { ...content.reviews[idx], ...req.body };
  writeContent(content);
  res.json({ success: true });
});

router.delete("/reviews/:id", authMiddleware, (req, res) => {
  const content = readContent();
  content.reviews = (content.reviews || []).filter((r: { id: string }) => r.id !== req.params.id);
  writeContent(content);
  res.json({ success: true });
});

// ---- COUNTERS ----
router.put("/counters", authMiddleware, (req, res) => {
  const content = readContent();
  content.counters = { ...(content.counters || {}), ...req.body };
  writeContent(content);
  res.json({ success: true });
});

// ---- IMAGE UPLOAD & LIBRARY ----
router.post("/upload", authMiddleware, upload.single("image"), (req, res) => {
  if (!req.file) { res.status(400).json({ success: false, error: "No file" }); return; }
  const relativePath = `img/uploads/${req.file.filename}`;
  res.json({ success: true, path: relativePath, filename: req.file.filename });
});

router.get("/images", authMiddleware, (req, res) => {
  try {
    const files = readdirSync(UPLOADS_DIR).filter(f =>
      /\.(jpg|jpeg|png|gif|webp)$/i.test(f)
    );
    const images = files.map(filename => ({
      filename,
      path: `img/uploads/${filename}`,
    }));
    res.json(images);
  } catch {
    res.json([]);
  }
});

router.delete("/images/:filename", authMiddleware, (req, res) => {
  const filename = Array.isArray(req.params.filename) ? req.params.filename[0] : req.params.filename;
  const filepath = path.join(UPLOADS_DIR, path.basename(filename));
  try {
    unlinkSync(filepath);
    res.json({ success: true });
  } catch {
    res.status(404).json({ success: false, error: "File not found" });
  }
});

export default router;
