import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import authRoutes from "./routes/authRoute.js";
import { userMiddleWare } from "./middleware/userMiddleware.js";
import downloadRoutes from "./routes/downloadRoute.js";
import wallpaperRoutes from "./routes/wallpapersRoute.js";
import aiRoute from "./routes/aiRoute.js"

const app = express();

const publishableKey = process.env.CLERK_PUBLISHABLE_KEY;
const secretKey = process.env.CLERK_SECRET_KEY;

if (!publishableKey || !secretKey) {
  throw new Error("Clerk environment keys are missing");
}

app.use(
  clerkMiddleware({
    publishableKey,
    secretKey,
  }),
);

app.use(cors());
app.use(express.json());
// app.use(userMiddleWare());
app.use("/api/wallpapers", wallpaperRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", downloadRoutes);
app.use("/api/ai/", aiRoute);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Wallpaper server is running",
  });
});

export default app;
