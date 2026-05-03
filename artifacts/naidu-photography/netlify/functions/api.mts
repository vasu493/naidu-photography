import { getStore } from "@netlify/blobs";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// =============================================
// JWT Utilities (using Web Crypto API)
// =============================================

function base64urlEncode(data: string): string {
  return btoa(data).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64urlDecode(str: string): string {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  return atob(str);
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signJWT(
  payload: Record<string, unknown>,
  secret: string
): Promise<string> {
  const header = base64urlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64urlEncode(
    JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + 86400 })
  );
  const data = `${header}.${body}`;
  const key = await getHmacKey(secret);
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(data)
  );
  const encodedSig = base64urlEncode(
    String.fromCharCode(...new Uint8Array(sig))
  );
  return `${data}.${encodedSig}`;
}

async function verifyJWT(
  token: string,
  secret: string
): Promise<Record<string, unknown> | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, payload, signature] = parts;
    const data = `${header}.${payload}`;
    const key = await getHmacKey(secret);
    const sigBytes = Uint8Array.from(base64urlDecode(signature), (c) =>
      c.charCodeAt(0)
    );
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes,
      new TextEncoder().encode(data)
    );
    if (!valid) return null;
    const decoded = JSON.parse(base64urlDecode(payload));
    if (decoded.exp && decoded.exp < Date.now() / 1000) return null;
    return decoded;
  } catch {
    return null;
  }
}

// =============================================
// Helpers
// =============================================

const JWT_SECRET =
  process.env.JWT_SECRET || "naidu-photography-default-secret-2024";
const ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD || "naidu@admin2024";

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      ...headers,
    },
  });
}

function setCookie(name: string, value: string, maxAge: number): string {
  return `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

function getCookie(request: Request, name: string): string | null {
  const cookies = request.headers.get("cookie") || "";
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? match[1] : null;
}

async function isAuthenticated(request: Request): Promise<boolean> {
  const token = getCookie(request, "admin_token");
  if (!token) return false;
  const payload = await verifyJWT(token, JWT_SECRET);
  return !!payload;
}

function genId(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// =============================================
// Netlify Blobs – Content Storage
// =============================================

// Load initial content from static file for seeding
function loadInitialContent(): Record<string, any> {
  try {
    const __dirname = dirname(fileURLToPath(import.meta.url));
    const contentPath = resolve(__dirname, "..", "..", "public", "content.json");
    return JSON.parse(readFileSync(contentPath, "utf-8"));
  } catch {
    // Fallback: return minimal content structure
    return { portfolio: [], services: [], team: [], reviews: [], latestPosts: [], counters: {} };
  }
}

async function getContentStore() {
  return getStore("naidu-content");
}

async function getContent(): Promise<Record<string, any>> {
  const store = await getContentStore();
  const existing = await store.get("content", { type: "json" });
  if (existing) return existing as Record<string, any>;
  // Seed with initial content from static file
  const initialContent = loadInitialContent();
  await store.setJSON("content", initialContent);
  return initialContent as Record<string, any>;
}

async function setContent(data: Record<string, any>): Promise<void> {
  const store = await getContentStore();
  await store.setJSON("content", data);
}

// Password storage in blobs (fallback to env var)
async function getAdminPassword(): Promise<string> {
  const store = await getContentStore();
  const storedPw = await store.get("admin_password");
  if (storedPw) return storedPw;
  return ADMIN_PASSWORD;
}

async function setAdminPassword(newPassword: string): Promise<void> {
  const store = await getContentStore();
  await store.set("admin_password", newPassword);
}

// =============================================
// Route Handler
// =============================================

export default async (request: Request) => {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, ""); // trim trailing slash
  const method = request.method;

  // Handle CORS preflight
  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Credentials": "true",
      },
    });
  }

  try {
    // ---- AUTH ROUTES ----

    // POST /api/admin/login
    if (path === "/api/admin/login" && method === "POST") {
      const body = await request.json();
      const password = body.password;
      const correctPassword = await getAdminPassword();
      if (!password || password !== correctPassword) {
        return json({ success: false, error: "Incorrect password" }, 401);
      }
      const token = await signJWT({ role: "admin" }, JWT_SECRET);
      return json(
        { success: true },
        200,
        { "Set-Cookie": setCookie("admin_token", token, 86400) }
      );
    }

    // GET /api/admin/check
    if (path === "/api/admin/check" && method === "GET") {
      const loggedIn = await isAuthenticated(request);
      return json({ loggedIn });
    }

    // GET or POST /api/admin/logout
    if (path === "/api/admin/logout") {
      return json(
        { success: true },
        200,
        { "Set-Cookie": setCookie("admin_token", "", 0) }
      );
    }

    // POST /api/admin/change-password
    if (path === "/api/admin/change-password" && method === "POST") {
      if (!(await isAuthenticated(request))) {
        return json({ success: false, error: "Unauthorized" }, 401);
      }
      const body = await request.json();
      const { currentPassword, newPassword } = body;
      const correctPassword = await getAdminPassword();
      if (currentPassword !== correctPassword) {
        return json(
          { success: false, error: "Current password is incorrect" },
          401
        );
      }
      if (!newPassword || newPassword.length < 6) {
        return json(
          {
            success: false,
            error: "New password must be at least 6 characters",
          },
          400
        );
      }
      await setAdminPassword(newPassword);
      return json({ success: true });
    }

    // ---- PUBLIC CONTENT ROUTES ----

    // GET /api/content (full content)
    if (path === "/api/content" && method === "GET") {
      const content = await getContent();
      return json(content);
    }

    // GET /api/portfolio
    if (path === "/api/portfolio" && method === "GET") {
      const content = await getContent();
      return json(content.portfolio || []);
    }

    // GET /api/services
    if (path === "/api/services" && method === "GET") {
      const content = await getContent();
      return json(content.services || []);
    }

    // GET /api/team
    if (path === "/api/team" && method === "GET") {
      const content = await getContent();
      return json(content.team || []);
    }

    // GET /api/reviews
    if (path === "/api/reviews" && method === "GET") {
      const content = await getContent();
      return json(content.reviews || []);
    }

    // GET /api/latest-posts
    if (path === "/api/latest-posts" && method === "GET") {
      const content = await getContent();
      return json(content.latestPosts || []);
    }

    // GET /api/counters
    if (path === "/api/counters" && method === "GET") {
      const content = await getContent();
      return json(content.counters || {});
    }

    // ---- ADMIN CRUD ROUTES (require auth) ----

    // Auth check for all admin write routes
    const isAdminRoute =
      path.startsWith("/api/admin/") &&
      !path.includes("/login") &&
      !path.includes("/check") &&
      !path.includes("/logout");
    if (isAdminRoute && !(await isAuthenticated(request))) {
      return json({ success: false, error: "Unauthorized" }, 401);
    }

    // --- PORTFOLIO CRUD ---
    // GET /api/admin/portfolio
    if (path === "/api/admin/portfolio" && method === "GET") {
      const content = await getContent();
      return json(content.portfolio || []);
    }

    // POST /api/admin/portfolio
    if (path === "/api/admin/portfolio" && method === "POST") {
      const content = await getContent();
      const body = await request.json();
      const { category, title, link, thumbnail } = body;
      if (!title || !link) {
        return json(
          { success: false, error: "Title and link required" },
          400
        );
      }
      const item = {
        id: genId(),
        category,
        title,
        link,
        thumbnail: thumbnail || "",
      };
      content.portfolio = [...(content.portfolio || []), item];
      await setContent(content);
      return json({ success: true, item });
    }

    // PUT /api/admin/portfolio/:id
    const portfolioEditMatch = path.match(/^\/api\/admin\/portfolio\/(.+)$/);
    if (portfolioEditMatch && method === "PUT") {
      const content = await getContent();
      const id = portfolioEditMatch[1];
      const idx = (content.portfolio || []).findIndex(
        (p: any) => p.id === id
      );
      if (idx === -1) {
        return json({ success: false, error: "Not found" }, 404);
      }
      const body = await request.json();
      content.portfolio[idx] = { ...content.portfolio[idx], ...body };
      await setContent(content);
      return json({ success: true });
    }

    // DELETE /api/admin/portfolio/:id
    if (portfolioEditMatch && method === "DELETE") {
      const content = await getContent();
      const id = portfolioEditMatch[1];
      content.portfolio = (content.portfolio || []).filter(
        (p: any) => p.id !== id
      );
      await setContent(content);
      return json({ success: true });
    }

    // --- SERVICES CRUD ---
    if (path === "/api/admin/services" && method === "GET") {
      const content = await getContent();
      return json(content.services || []);
    }

    if (path === "/api/admin/services" && method === "POST") {
      const content = await getContent();
      const body = await request.json();
      const item = { id: genId(), ...body };
      content.services = [...(content.services || []), item];
      await setContent(content);
      return json({ success: true, item });
    }

    const serviceEditMatch = path.match(/^\/api\/admin\/services\/(.+)$/);
    if (serviceEditMatch && method === "PUT") {
      const content = await getContent();
      const id = serviceEditMatch[1];
      const idx = (content.services || []).findIndex(
        (s: any) => s.id === id
      );
      if (idx === -1)
        return json({ success: false, error: "Not found" }, 404);
      const body = await request.json();
      content.services[idx] = { ...content.services[idx], ...body };
      await setContent(content);
      return json({ success: true });
    }

    if (serviceEditMatch && method === "DELETE") {
      const content = await getContent();
      const id = serviceEditMatch[1];
      content.services = (content.services || []).filter(
        (s: any) => s.id !== id
      );
      await setContent(content);
      return json({ success: true });
    }

    // --- TEAM CRUD ---
    if (path === "/api/admin/team" && method === "GET") {
      const content = await getContent();
      return json(content.team || []);
    }

    if (path === "/api/admin/team" && method === "POST") {
      const content = await getContent();
      const body = await request.json();
      const item = { id: genId(), ...body };
      content.team = [...(content.team || []), item];
      await setContent(content);
      return json({ success: true, item });
    }

    const teamEditMatch = path.match(/^\/api\/admin\/team\/(.+)$/);
    if (teamEditMatch && method === "PUT") {
      const content = await getContent();
      const id = teamEditMatch[1];
      const idx = (content.team || []).findIndex((t: any) => t.id === id);
      if (idx === -1)
        return json({ success: false, error: "Not found" }, 404);
      const body = await request.json();
      content.team[idx] = { ...content.team[idx], ...body };
      await setContent(content);
      return json({ success: true });
    }

    if (teamEditMatch && method === "DELETE") {
      const content = await getContent();
      const id = teamEditMatch[1];
      content.team = (content.team || []).filter((t: any) => t.id !== id);
      await setContent(content);
      return json({ success: true });
    }

    // --- REVIEWS CRUD ---
    if (path === "/api/admin/reviews" && method === "GET") {
      const content = await getContent();
      return json(content.reviews || []);
    }

    if (path === "/api/admin/reviews" && method === "POST") {
      const content = await getContent();
      const body = await request.json();
      const item = { id: genId(), ...body };
      content.reviews = [...(content.reviews || []), item];
      await setContent(content);
      return json({ success: true, item });
    }

    const reviewEditMatch = path.match(/^\/api\/admin\/reviews\/(.+)$/);
    if (reviewEditMatch && method === "PUT") {
      const content = await getContent();
      const id = reviewEditMatch[1];
      const idx = (content.reviews || []).findIndex(
        (r: any) => r.id === id
      );
      if (idx === -1)
        return json({ success: false, error: "Not found" }, 404);
      const body = await request.json();
      content.reviews[idx] = { ...content.reviews[idx], ...body };
      await setContent(content);
      return json({ success: true });
    }

    if (reviewEditMatch && method === "DELETE") {
      const content = await getContent();
      const id = reviewEditMatch[1];
      content.reviews = (content.reviews || []).filter(
        (r: any) => r.id !== id
      );
      await setContent(content);
      return json({ success: true });
    }

    // --- LATEST POSTS CRUD ---
    if (path === "/api/admin/latest-posts" && method === "GET") {
      const content = await getContent();
      return json(content.latestPosts || []);
    }

    if (path === "/api/admin/latest-posts" && method === "POST") {
      const content = await getContent();
      const body = await request.json();
      const item = { id: genId(), ...body };
      content.latestPosts = [...(content.latestPosts || []), item];
      await setContent(content);
      return json({ success: true, item });
    }

    const postEditMatch = path.match(/^\/api\/admin\/latest-posts\/(.+)$/);
    if (postEditMatch && method === "PUT") {
      const content = await getContent();
      const id = postEditMatch[1];
      const idx = (content.latestPosts || []).findIndex(
        (p: any) => p.id === id
      );
      if (idx === -1)
        return json({ success: false, error: "Not found" }, 404);
      const body = await request.json();
      content.latestPosts[idx] = { ...content.latestPosts[idx], ...body };
      await setContent(content);
      return json({ success: true });
    }

    if (postEditMatch && method === "DELETE") {
      const content = await getContent();
      const id = postEditMatch[1];
      content.latestPosts = (content.latestPosts || []).filter(
        (p: any) => p.id !== id
      );
      await setContent(content);
      return json({ success: true });
    }

    // --- COUNTERS ---
    if (path === "/api/admin/counters" && method === "PUT") {
      const content = await getContent();
      const body = await request.json();
      content.counters = { ...(content.counters || {}), ...body };
      await setContent(content);
      return json({ success: true });
    }

    // --- IMAGE ENDPOINTS (disabled on Netlify) ---
    if (path === "/api/admin/images" && method === "GET") {
      return json([]);
    }

    if (path === "/api/admin/upload" && method === "POST") {
      return json(
        {
          success: false,
          error:
            "Image upload is not available on Netlify. Add images via Git commits.",
        },
        400
      );
    }

    const imgDeleteMatch = path.match(/^\/api\/admin\/images\/(.+)$/);
    if (imgDeleteMatch && method === "DELETE") {
      return json(
        {
          success: false,
          error: "Image deletion is not available on Netlify.",
        },
        400
      );
    }

    // ---- FALLBACK ----
    return json({ error: "Not found", path }, 404);
  } catch (err: any) {
    console.error("API Error:", err);
    return json({ success: false, error: err.message || "Server error" }, 500);
  }
};

export const config = {
  path: "/api/*",
};
