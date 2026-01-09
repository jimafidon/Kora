import mongoose from "mongoose";

const connectDB = async (uri) => {
  const mongoUri = uri || process.env.MONGO_URI || "mongodb://127.0.0.1:27017/kora";
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;
