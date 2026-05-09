import mongoose from "mongoose";
import config from "./config.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(config.MongoDB_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error);
    }
}