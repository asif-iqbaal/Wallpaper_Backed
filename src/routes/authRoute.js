import express from "express";
import { asyncUser } from '../controllers/userAuthController.js';

const router = express.Router();

router.post('/sync',asyncUser);

export default router;