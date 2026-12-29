import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URI);
    console.log("Db connected");

    return connect;
  } catch (error) {
    throw new Error(error.message);
  }
}

export default connectDB;
