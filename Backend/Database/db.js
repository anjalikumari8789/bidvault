import mongoose from "mongoose";

export const Connection = () => {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
        console.error("MONGO_URI is not set. Skipping MongoDB connection.");
        return;
    }

    mongoose.connect(mongoUri, {
        dbName: "Bidvault",
    })
    .then(() => {
        console.log("Successfully Connected to MongoDB");
    })
    .catch((err) => {
        console.log(err);
    })
};