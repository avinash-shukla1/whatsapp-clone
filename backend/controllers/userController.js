import User from "../models/User.js";

export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user;

    // fetch all users including the logged in user for testing
    const filteredUsers = await User.find({}).select(
      "-password -otp -otpExpiry"
    );

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
