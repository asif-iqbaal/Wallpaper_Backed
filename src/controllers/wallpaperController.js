import Wallpaper from "../models/wallpaperModel.js";

export const wallpapers = async (req, res) => {
  try {

    const wallpaper = await Wallpaper.find();

    return res.status(200).json({
      success: true,
      count: wallpaper.length,
      wallpaper,
    });
  } catch (error) {
    console.log("Error:", error);

    return res.status(500).json({
      success: false,
      message: `Error: ${error.message}`,
    });
  }
};
