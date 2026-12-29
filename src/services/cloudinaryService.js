import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";

export default async function cloudinaryService(imageBuffer) {
  try {
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "ai-wallpapers",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        },
      );

      Readable.from(imageBuffer).pipe(uploadStream);
    });

    return result.secure_url;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error.message);
    throw error;
  }
}
