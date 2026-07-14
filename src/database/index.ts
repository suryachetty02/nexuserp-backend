import mongoose from "mongoose";
import { getEnv } from "../config/env";

const connectDatabase = async (): Promise<void> => {
  const env = getEnv();

  try {
    await mongoose.connect(env.mongodbUri);

    console.log("✅ MongoDB Atlas connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed");
    console.error(error);

    process.exit(1);
  }
};

export default connectDatabase;