import express from 'express';
import CaptainRoutes from './routes/captain.routes.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import createConnection from './db/db.js';
import { connect } from './service/rabbit.js';
import { subscribeToQueue } from './service/rabbit.js';
import { handleNewRide } from './controller/captain.controller.js';

dotenv.config();
await createConnection();
await connect();
const app = express();

app.use(express.json());
app.use(cookieParser());

await subscribeToQueue('new-ride', (data) => {
    console.log('Received new ride:', JSON.parse(data));
    handleNewRide(data);
});


app.use('/', CaptainRoutes);

app.listen(3002, () => {
    console.log(`Server is running on port 3002`);
});

