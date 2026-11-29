import jwt from "jsonwebtoken";
import CaptainModules from "../models/captain.modules.js";
import blacklistToken from '../models/blacklistToken.js'


export const authCaptain = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if(!token) {
            return res.status(401).json({ message: 'No token provided' });
        }
        const blacklistedToken = await blacklistToken.findOne({ token });
        if(blacklistedToken) {
            return res.status(401).json({ message: 'Token is blacklisted' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const Captain = await CaptainModules.findById(decoded.id);
        if(!Captain) {
            return res.status(401).json({ message: 'Captain not found' });
        }
        req.Captain = Captain;
        next();
    } catch {
        res.status(500).json({ message: 'Error authenticating Captain' })
    }
}