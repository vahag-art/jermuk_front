import { getData } from "@/helpers/db.js";
import { forwardTestWrite } from "@/helpers/forwardTestWrite";

const allowedMethods = ["GET", "POST", "PUT", "DELETE"];

export default async function handler(req, res) {
  const { method, query: { id, alias } } = req;

  if (!allowedMethods.includes(method)) {
    res.setHeader("Allow", allowedMethods);
    return res.status(405).end();
  }
  if (id !== undefined && (typeof id !== "string" || !/^[a-f0-9]{24}$/i.test(id))) {
    return res.status(400).json({ error: "Invalid offer ID." });
  }
  if ((method === "PUT" || method === "DELETE") && !id) {
    return res.status(400).json({ error: "Offer ID is required." });
  }
  if (method !== "GET") return forwardTestWrite(req, res, "offers", id);

  if (alias !== undefined && typeof alias !== "string") {
    return res.status(400).json({ error: "Invalid offer alias." });
  }
  const endpoint = alias ? "/offers/alias/" + encodeURIComponent(alias) : id ? "/offers/" + id : "/offers";
  const data = await getData(endpoint);
  if (!data) return res.status(alias || id ? 404 : 502).json({ error: "Offer data unavailable." });
  return res.status(200).json(data);
}
