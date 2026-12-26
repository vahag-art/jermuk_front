import { getAuth } from "@clerk/nextjs/server";
import { uploadImage } from "@/helpers/cloudinary";

export const config = { api: { bodyParser: { sizeLimit: "4200kb" } } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  if (!getAuth(req).userId) {
    return res.status(401).json({ error: "Sign in to upload an image." });
  }

  const { image } = req.body ?? {};
  if (typeof image !== "string" || !/^data:image\/[\w.+-]+;base64,/.test(image)) {
    return res.status(400).json({ error: "Choose a valid image file." });
  }

  if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return res.status(503).json({ error: "Image storage is not configured." });
  }

  try {

    const uploadedImageUrl = await uploadImage(image);
    return res.status(200).json({ url: uploadedImageUrl });
  } catch (error) {
    return res.status(500).json({ error: "Image upload failed" });
  }
}