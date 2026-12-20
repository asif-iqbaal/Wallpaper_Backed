import express from 'express';
import { wallpapers } from '../controllers/wallpaperController.js';

const router = express.Router();

router.get('/', wallpapers);

export default router;