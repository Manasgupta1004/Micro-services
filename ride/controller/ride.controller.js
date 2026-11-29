import { subscribeToQueue, publishToQueue } from '../service/rabbit.js';
import rideModel from '../models/ride.model.js';


export const createRide = async (req, res) => {
    try {
        const user = req.user;

        const { pickupLocation, dropoffLocation } = req.body;

        const ride = new rideModel({
            passenger: user._id,
            pickupLocation,
            dropoffLocation
        });
        await publishToQueue(
            'new-ride',
            JSON.stringify(ride)
        );
        ride.save()
        res.status(201).json({
            message: 'Ride created successfully',
            ride
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: error.message,
            message: 'Internal Server Error'
        });
    }
};

export const acceptRide = async (req, res) => {
    try {
        const { rideId } = req.params;

        const ride = await rideModel.findById(rideId);

        if (!ride) {
            return res.status(404).json({
                message: 'Ride not found'
            });
        }

        if (ride.status === 'accepted') {
            return res.status(400).json({
                message: 'Ride already accepted'
            });
        }

        ride.status = 'accepted';
        ride.captain = req.captain._id;

        await ride.save();

        await publishToQueue(
            'ride-accepted',
            JSON.stringify(ride)
        );

        return res.status(200).json({
            message: 'Ride accepted successfully',
            ride
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error accepting ride',
            error: error.message
        });
    }
};

