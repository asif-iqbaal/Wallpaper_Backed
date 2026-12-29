export default function ImageService(image) {
  try {
    const response = Buffer.from(image, "base64");

    return response;
  } catch (error) {
    console.log("Image Service error:", error.message);
    throw error;
  }
}
