import { getAuth } from "@clerk/nextjs/server";

const serverUrl = process.env.SERVER_URL || "http://localhost:3004";
const resources = { categories: "dcat", diseases: "disease" };
const objectId = /^[a-f0-9]{24}$/i;

export default async function handler(req, res) {
  const { userId } = getAuth(req);
  if (!userId) return res.status(401).json({ error: "Sign in required." });

  const { method, query } = req;
  const { resource, id, category_id: categoryId } = query;
  if (typeof resource !== "string" || !Object.hasOwn(resources, resource)) {
    return res.status(404).json({ error: "Resource not found." });
  }

  const allowed = ["GET", "POST", "PUT", "DELETE"];
  if (!allowed.includes(method)) {
    res.setHeader("Allow", allowed);
    return res.status(405).end();
  }

  const needsId = method === "PUT" || method === "DELETE";
  if ((needsId && !id) || (id && (typeof id !== "string" || !objectId.test(id))) ||
      (categoryId && (typeof categoryId !== "string" || !objectId.test(categoryId)))) {
    return res.status(400).json({ error: "Invalid record ID." });
  }

  const endpoint = new URL(serverUrl.replace(/\/+$/, "") + "/" + resources[resource]);
  if (id && method !== "POST") endpoint.pathname += "/" + id;
  if (categoryId && resource === "diseases" && method === "GET") {
    endpoint.searchParams.set("category_id", categoryId);
  }

  try {
    const upstream = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: method === "POST" || method === "PUT" ? JSON.stringify(req.body) : undefined,
      cache: "no-store",
    });
    res.setHeader("Content-Type", upstream.headers.get("Content-Type") ?? "application/json");
    return res.status(upstream.status).send(await upstream.text());
  } catch {
    return res.status(502).json({ error: "The disease API is unavailable." });
  }
}
