import mongoose from 'mongoose'

const rideSchema = mongoose.Schema({
    driver: {
        type: mongoose.Schema.Types.ObjectId,
    },
    pickupLocation: {
        type: String,
        required: true
    },
    dropoffLocation: {
        type: String,
        required: true
    },
    passenger: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    status:{
        type: String,
        enum: ['pending', 'accepted', 'completed', 'cancelled'],
        default: 'pending'
    }
})

const rideModel = mongoose.model('Ride', rideSchema)

export default rideModel