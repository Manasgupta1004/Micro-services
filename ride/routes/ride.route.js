import express from 'express';
import authenticateUser, { authenticateCaptain } from '../middleware/userauth.js';
import { createRide, acceptRide } from '../controller/ride.controller.js';

const router = express.Router();

router.post('/create-ride', authenticateUser, createRide);
router.post('/accept-ride/:rideId', authenticateCaptain, acceptRide);

export default router;