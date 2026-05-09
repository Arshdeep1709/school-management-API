import { schoolModel } from "../models/schoolModel.js";

export const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;
        if (!name || !address || !latitude || !longitude) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        const newSchool = new schoolModel({
            name,
            address,
            latitude,
            longitude
        });
        await newSchool.save();
        return res.status(201).json({
            success: true,
            message: "School added successfully",
            data: newSchool
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export const listSchools = async (req, res) => {
    try {
        const {latitude, longitude} = req.body;
        if (!latitude || !longitude) {
            return res.status(400).json({
                success: false,
                message: "latitude and longitude are required"
            });
        }
        const schools = await schoolModel.find({});
        const schoolsWithDistance = schools.map(school => {
            const distance = Math.sqrt(Math.pow(school.latitude - latitude, 2) + Math.pow(school.longitude - longitude, 2));
            return {
                ...school._doc,
                distance
            }
        });
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);
        return res.status(200).json({
            success: true,
            message: "Schools fetched successfully",
            data: schoolsWithDistance
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}