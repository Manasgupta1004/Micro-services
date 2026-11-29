import express from "express";
import { registerCaptain, loginCaptain, logoutCaptain, profile, availableCaptain, waitForNewRide } from "../controller/captain.controller.js";
import { authCaptain } from "../middleware/authMiddleware.js";

const router = express.Router()

router.post('/register', registerCaptain);
router.post('/login', loginCaptain);
router.post('/logout', logoutCaptain);
router.post('/profile', authCaptain, profile);
router.put('/captain-available', authCaptain, availableCaptain)
router.get('/new-ride', authCaptain, waitForNewRide)

export default router;