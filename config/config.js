import dotenv from 'dotenv';

dotenv.config();

if (!process.env.MONGO_DB_URI) {
    throw new Error("MONGO_DB_URI is not defined in the environmental variables");
}

const config = {
    MongoDB_URI: process.env.MONGO_DB_URI
}
export default config;