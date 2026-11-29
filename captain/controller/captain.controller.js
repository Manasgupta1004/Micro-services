import captainModel from "../models/captain.modules.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import blacklistTokenModel from "../models/blacklistToken.js";
import { subscribeToQueue, publishToQueue } from '../service/rabbit.js';


export const registerCaptain = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingCaptain = await captainModel.findOne({ email })
        if (existingCaptain) {
            return res.status(400).json({ message: "Captain already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newCaptain = new captainModel({ name, email, password: hashedPassword });
        await newCaptain.save();
        const token = jwt.sign({ id: newCaptain._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.cookie("token", token, { httpOnly: true });
        res.status(201).json({ message: "Captain registered successfully", Captain: newCaptain, token: token });
    } catch (error) {
        res.status(500).json({ message: "Error registering Captain" });
    }
}

export const loginCaptain = async (req, res) => {
    try {
        const { email, password } = req.body;
        const Captain = await captainModel.findOne({ email });
        if (!Captain) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, Captain.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: Captain._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.cookie("token", token, { httpOnly: true });
        res.status(200).json({ message: "Captain logged in successfully", Captain: Captain, token: token });
    } catch (error) {
        res.status(500).json({ message: "Error logging in Captain" });
    }
}

export const logoutCaptain = async (req, res) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(400).json({ message: "No token provided" });
        }
        await blacklistTokenModel.create({ token });
        res.clearCookie("token");
        res.status(200).json({ message: "Captain logged out successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error logging out Captain", error: error.message });
    }
}

export const profile = async (req, res) => {
    try {
        const Captain = req.Captain;
        res.status(200).json({ Captain: Captain });
    } catch (error) {
        res.status(500).json({ message: "Error fetching Captain profile" });
    }
}

export const availableCaptain = async (req, res) => {
    try {
        const captain = await captainModel.findById(req.Captain._id);
        if (!captain) {
            return res.status(400).json({ message: 'captain not found' });
        }
        captain.isAvailable = !captain.isAvailable;
        await captain.save();
        res.status(200).json({ message: 'captain availability updated', isAvailable: captain.isAvailable });
    } catch (error) {
        res.status(500).json({ message: 'captain are not available', error: error.message })
    }
}

const pendingRequests = [];

export const waitForNewRide = async (req, res) => {
    const timeout = setTimeout(() => {
        const index = pendingRequests.findIndex(
            item => item.res === res
        );

        if (index !== -1) {
            pendingRequests.splice(index, 1);
        }

        res.status(204).end();
    }, 30000);

    pendingRequests.push({ res, timeout });
};

// Ye function server.js se call hoga
export const handleNewRide = (data) => {
    const rideData = JSON.parse(data);

    pendingRequests.forEach(({ res, timeout }) => {
        clearTimeout(timeout);
      return res.json({ data: rideData });
    });

    pendingRequests.length = 0;
};