import express from 'express';
import userRoutes from './routes/user.route.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import createConnection from './db/db.js';
import { connect, subscribeToQueue } from './service/rabbit.js';

dotenv.config();
await createConnection();
await connect();
const app = express();

app.use(express.json());
app.use(cookieParser());

await subscribeToQueue('ride-accepted', (data) => {
    const ride = JSON.parse(data);

    console.log('Ride accepted:', ride);
});

app.use('/', userRoutes);

app.listen(3001, () => {
    console.log(`Server is running on port 3001`);
});