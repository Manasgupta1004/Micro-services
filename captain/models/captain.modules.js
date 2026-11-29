import mongoose from 'mongoose'


const CaptainSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: false
    }
})

const Captain = mongoose.model('Captain', CaptainSchema)

export default Captain