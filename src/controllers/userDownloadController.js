import Library from "../models/userDownload.js";
import Wallpaper from "../models/wallpaperModel.js";

export const DownloadWallpaper = async (req, res) => {
  try {
    const user_id = req.dbuserId;
    const { wallpaperId } = req.params;

    // Check whether wallpaper exists
    const wallpaper = await Wallpaper.findById(wallpaperId);

    if (!wallpaper) {
      return res.status(404).json({
        success: false,
        message: "Wallpaper does not exist",
      });
    }

    // Check whether wallpaper is already in user's library
    const existing = await Library.findOne({
      user: user_id,
      wallpaper: wallpaperId,
    });

    if (existing) {
      return res.status(200).json({
        success: true,
        message: "Wallpaper already exists in your library",
        download: existing,
        alreadyExists: true,
      });
    }

    // Save wallpaper to user's library
    const download = await Library.create({
      user: user_id,
      wallpaper: wallpaperId,
    });

    return res.status(201).json({
      success: true,
      download,
      message: "Wallpaper saved to your library",
      alreadyExists: false,
    });
  } catch (error) {
    console.error("Download error:", error);

    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        message: "Wallpaper already exists in your library",
        alreadyExists: true,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Downloading failed",
    });
  }
};


export const LibraryWallpaper = async (req, res) => {
    try {
        const user_id = req.dbuserId;
        const fetchLibrary = await Library.find({user : user_id}).populate("wallpaper");
        if(fetchLibrary.length === 0){
            return res.status(404).json({
                success : false,
                message : "User Library Not Found",
                library : [],
            });
        }
        // Use status code 200 when success in Get , and use 201 when Post success.
        return res.status(200).json({
            success : true,
            library : fetchLibrary,
        });
        
    } catch (error) {
        console.log("Error",error);
        return res.status(500).json({
            success : false,
            message : error.message,
        })
    }
}
