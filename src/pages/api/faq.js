import { getData, createData, updateData, deleteData } from "@/helpers/db.js";
import { getAuth } from "@clerk/nextjs/server";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query;

  if (["POST", "PUT", "DELETE"].includes(method) && !getAuth(req).userId) {
    return res.status(401).json({ error: "Sign in required." });
  }

  switch (method) {
    case "GET":
      try {
        /*
        if (query.alias) {
          const room = await getData(`/faq/alias/${query.alias}`);
          if (!room) return res.status(404).json({ message: "Faq not found" });
          return res.status(200).json(room);
        }*/


        if (id) {
          // Fetch a single faq by ID
          const faq = await getData(`/faq/${id}`);
          if (!faq) return res.status(404).json({ message: "Faq not found" });
          return res.status(200).json(faq);
        }
        // Fetch all faqs
        const faqs = await getData("/faq");
        return res.status(200).json(faqs);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newFaq = await createData("/faq", req.body);
        return res.status(201).json(newFaq);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Faq ID is required" });
        const updatedFaq = await updateData(`/faq/${id}`, req.body);
        return res.status(200).json(updatedFaq);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Faq ID is required" });
        const deletedFaq = await deleteData(`/faq/${id}`);
        return res.status(200).json({ message: "Faq deleted successfully", deletedFaq });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
