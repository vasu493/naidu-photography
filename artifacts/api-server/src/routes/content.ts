import { Router } from "express";
import { readFileSync } from "fs";
import path from "path";

const router = Router();

const CONTENT_PATH = path.resolve(process.cwd(), "..", "naidu-photography", "public", "content.json");

function readContent() {
  return JSON.parse(readFileSync(CONTENT_PATH, "utf-8"));
}

router.get("/portfolio", (_req, res) => {
  const content = readContent();
  res.json(content.portfolio || []);
});

router.get("/services", (_req, res) => {
  const content = readContent();
  res.json(content.services || []);
});

router.get("/team", (_req, res) => {
  const content = readContent();
  res.json(content.team || []);
});

router.get("/reviews", (_req, res) => {
  const content = readContent();
  res.json(content.reviews || []);
});

router.get("/latest-posts", (_req, res) => {
  const content = readContent();
  res.json(content.latestPosts || []);
});

router.get("/counters", (_req, res) => {
  const content = readContent();
  res.json(content.counters || {});
});

export default router;
