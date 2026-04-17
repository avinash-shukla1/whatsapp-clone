import express from "express";
import { loginUser, verifyOTP, resendOTP, updateProfile } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", loginUser);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);
router.put("/profile", protect, updateProfile);

export default router;
