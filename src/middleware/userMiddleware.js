import { getAuth } from "@clerk/express";
import User from "../models/userModel.js";

export const userMiddleWare = async (req, res, next) => {
  try {
      const { isAuthenticated, userId } = getAuth(req);
      if (!isAuthenticated || !userId) {
        return res.status(401).json({
          success: false,
          message: "Please Login",
        });
      }
      const user = await User.findOne({clerkId : userId});
      if(!user){
       return res.status(401).json({
            success : false,
            message: "User not found",
        });
      }

      req.dbuserId = user._id;

      next();
  } catch (error) {
    console.log("Error", error);
    return res.status(401).json({
        success : false,
        message : "Invalid Request"
    });
  }
}