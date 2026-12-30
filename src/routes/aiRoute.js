import express from "express";
import CreateWallpaper from "../controllers/aiController.js";

const router = express.Router();

router.post("/generate", CreateWallpaper);

export default router;
