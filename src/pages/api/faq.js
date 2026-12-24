import { getAuth } from "@clerk/nextjs/server";
import { getData } from "@/helpers/db.js";

const allowedMethods = ["GET", "POST", "PUT", "DELETE"];
const testApiOrigin = "https://159.203.115.193";
const testSiteOrigin = "https://jermuk-front.vercel.app";

export default async function handler(req, res) {
  const { method, query: { id } } = req;

  if (!allowedMethods.includes(method)) {
    res.setHeader("Allow", allowedMethods);
    return res.status(405).end();
  }

  if (id !== undefined && (typeof id !== "string" || !/^[a-f0-9]{24}$/i.test(id))) {
    return res.status(400).json({ error: "Invalid FAQ ID." });
  }

  if (method === "GET") {
    const data = await getData(id ? `/faq/${id}` : "/faq");
    if (!data) {
      return res.status(id ? 404 : 502).json({ error: id ? "FAQ not found." : "FAQ API unavailable." });
    }
    return res.status(200).json(data);
  }

  if ((method === "PUT" || method === "DELETE") && !id) {
    return res.status(400).json({ error: "FAQ ID is required." });
  }

  const { userId, getToken } = getAuth(req);
  if (!userId) return res.status(401).json({ error: "Sign in required." });

  const isLocal = process.env.NODE_ENV === "development" && !process.env.VERCEL;
  const base = (process.env.SERVER_URL || "http://localhost:3004").replace(/\/+$/, "");
  if (!isLocal && (base !== testApiOrigin || req.headers.origin !== testSiteOrigin)) {
    return res.status(403).json({ error: "FAQ editing is available on the test site only." });
  }

  try {
    const token = isLocal ? null : await getToken();
    if (!isLocal && !token) return res.status(401).json({ error: "Sign in again." });

    const response = await fetch(`${base}/faq${method !== "POST" && id ? `/${id}` : ""}`, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: method === "DELETE" ? undefined : JSON.stringify(req.body),
      signal: AbortSignal.timeout(10000),
    });
    res.setHeader("Content-Type", response.headers.get("Content-Type") || "application/json");
    return res.status(response.status).send(await response.text());
  } catch {
    return res.status(502).json({ error: "FAQ API unavailable." });
  }
}
