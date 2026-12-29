
import ImageService from "../services/imageService.js";
import CloudeFlareService from "../services/cloudflareAi.js";
import cloudinaryService from "../services/cloudinaryService.js";

const CreateWallpaper = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                message: "Prompt is required"
            });
        }

        const base64 = await CloudeFlareService(prompt);

        const buffer = ImageService(base64);

        const imageUrl = await cloudinaryService(buffer);

        return res.status(200).json({
            success: true,
            imageUrl
        });

    } catch (error) {
        console.error("Create Wallpaper:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to generate wallpaper"
        });
    }
};

export default CreateWallpaper;
