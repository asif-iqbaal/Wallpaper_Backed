import CloudeFlareService from "./src/services/cloudflareAi.js";
import ImageService from "./src/services/imageService.js";
import cloudinaryService from "./src/services/cloudinaryService.js";


async function test() {
  try {
    // Generate image
    const base64 = await CloudeFlareService(
      "A futuristic anime city at night, 4K wallpaper",
    );

    // Convert Base64 to Buffer
    const buffer = ImageService(base64);

    // Upload to Cloudinary
    const imageUrl = await cloudinaryService(buffer);

    console.log("Image uploaded successfully!");
    console.log("Image URL:", imageUrl);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

test();
