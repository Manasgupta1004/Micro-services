import jwt from "jsonwebtoken";
import userModules from "../models/user.modules.js";


export const authUser = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if(!token) {
            return res.status(401).json({ message: 'No token provided' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModules.findById(decoded.id);
        if(!user) {
            return res.status(401).json({ message: 'User not found' });
        }
        req.user = user;
        next();
    } catch {
        res.status(500).json({ message: 'Error authenticating user' })
    }
}