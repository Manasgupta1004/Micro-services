import express from "express";
import { registerUser, loginUser, logoutUser, profile } from "../controller/user.controller.js";
import { authUser } from "../middleware/authMiddleware.js";

const router = express.Router()

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.post('/profile', authUser, profile);



export default router;