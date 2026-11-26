import express from 'express';
import userRoutes from './routes/user.route.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import createConnection from './db/db.js';

dotenv.config();
await createConnection();
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/users', userRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});