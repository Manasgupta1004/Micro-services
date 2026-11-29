import jwt from 'jsonwebtoken';
import axios from 'axios';

const authenticateUser = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: 'token not provided'
            });
        }

        const response = await axios.post(
            'http://localhost:3000/user/profile',
            {},
            {
                headers: {
                    Cookie: `token=${token}`
                }
            }
        );

        const user = response.data.user;

        if (!user) {
            return res.status(401).json({
                message: 'user not found'
            });
        }

        req.user = user;

        next();

    } catch (error) {
        console.log(error.response?.data || error.message);

        return res.status(401).json({
            message: 'Authentication failed', error: error.message
        });
    }
};

export default authenticateUser;


export const authenticateCaptain = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: 'token not provided'
            });
        }

        const response = await axios.post(
            'http://localhost:3000/captain/profile',
            {},
            {
                headers: {
                    Cookie: `token=${token}`
                }
            }
        );

        const captain = response.data.Captain;

        if (!captain) {
            return res.status(401).json({
                message: 'captain not found'
            });
        }

        req.captain = captain;

        next();

    } catch (error) {
        console.log(error.response?.data || error.message);

        return res.status(401).json({
            message: 'Authentication failed', error: error.message
        });
    }
}
