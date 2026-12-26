import { forwardTestWrite } from "@/helpers/forwardTestWrite";
import { getData } from "@/helpers/db.js";

const allowedMethods = ["GET", "POST", "PUT", "DELETE"];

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

  return forwardTestWrite(req, res, "faq", id);
}
