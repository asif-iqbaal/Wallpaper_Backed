import express from "express";
import { DownloadWallpaper, LibraryWallpaper } from "../controllers/userDownloadController.js";
import { userMiddleWare } from "../middleware/userMiddleware.js";

const router = express.Router();

router.post('/download/:wallpaperId',userMiddleWare,DownloadWallpaper);

router.get("/library", userMiddleWare, LibraryWallpaper);

export default router;