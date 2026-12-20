import { clerkClient, getAuth } from "@clerk/express";
import User from "../models/userModel.js";

export const asyncUser = async (req, res) => {
  try {
    // Get authenticated Clerk user
    const { isAuthenticated, userId } = getAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please sign in.",
      });
    }

    // Get Clerk user details
    const clerkUser = await clerkClient.users.getUser(userId);

    // Extract primary email
    const email = clerkUser.emailAddresses.find(
      (item) => item.id === clerkUser.primaryEmailAddressId
    )?.emailAddress;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "User email not found",
      });
    }

    // Extract name
    const name =
      [clerkUser.firstName, clerkUser.lastName]
        .filter(Boolean)
        .join(" ") || "User";

    // Create or update MongoDB user
    const user = await User.findOneAndUpdate(
      { clerkId: userId },
      {
        $set: {
          name,
          email,
          avatar: clerkUser.imageUrl || "",
        },
        $setOnInsert: {
          clerkId: userId,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "User synced successfully",
      user,
    });

  } catch (error) {
    console.error("User sync error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to sync user",
    });
  }
};
