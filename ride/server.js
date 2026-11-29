import express from 'express'
import rideRoutes from './routes/ride.route.js'
import dotenv from 'dotenv'
import connectDB from './db/db.js'
import cookieParser from 'cookie-parser'
import { connect} from './service/rabbit.js'


dotenv.config()
await connectDB()
await connect()
const app = express()
app.use(cookieParser())

app.use(express.json())
app.use('/', rideRoutes)

app.listen(3003, () => {
    console.log('Ride service is running on port 3003')
})