import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

export const DBConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    console.log("database is connected");
  } catch (error) {
    console.error("database connection failed ", error);
    process.exit(1);
  }
};
