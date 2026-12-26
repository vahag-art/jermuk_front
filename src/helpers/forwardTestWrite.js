import { getAuth } from "@clerk/nextjs/server";

const testApiOrigin = "https://159.203.115.193";
const testSiteOrigin = "https://jermuk-front.vercel.app";

export async function forwardTestWrite(req, res, resource, id) {
  const { method } = req;
  const { userId, getToken } = getAuth(req);
  if (!userId) return res.status(401).json({ error: "Sign in required." });

  const isLocal = process.env.NODE_ENV === "development" && !process.env.VERCEL;
  const base = (process.env.SERVER_URL || "http://localhost:3004").replace(/\/+$/, "");
  if (!isLocal && (base !== testApiOrigin || req.headers.origin !== testSiteOrigin)) {
    return res.status(403).json({ error: "Editing is available on the test site only." });
  }

  try {
    const token = isLocal ? null : await getToken();
    if (!isLocal && !token) return res.status(401).json({ error: "Sign in again." });

    const response = await fetch(`${base}/${resource}${method !== "POST" && id ? `/${id}` : ""}`, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: method === "DELETE" ? undefined : JSON.stringify(req.body),
      signal: AbortSignal.timeout(10000),
    });
    const body = await response.text();
    if (!body) return res.status(response.status).end();

    if (!response.headers.get("Content-Type")?.includes("application/json")) {
      const status = response.ok ? 502 : response.status;
      return res.status(status).json({ error: "Backend rejected the request (" + status + ")." });
    }
    res.setHeader("Content-Type", "application/json");
    return res.status(response.status).send(body);
  } catch {
    return res.status(502).json({ error: "Backend API unavailable." });
  }
}
