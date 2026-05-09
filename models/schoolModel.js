import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"]
    },
    address: {
        type: String,
        required: [true, "address is required"]
    },
    latitude: {
        type: Number,
        required: [true, "latitude is required"]
    },
    longitude: {
        type: Number,
        required: [true, "longitude is required"]
    }
}, { timestamps: true });

export const schoolModel = mongoose.model("School", schoolSchema);