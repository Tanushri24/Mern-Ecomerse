const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error("MONGO_URI is missing in server/.env");
    process.exit(1);
  }

  if (
    !mongoUri.startsWith("mongodb://") &&
    !mongoUri.startsWith("mongodb+srv://")
  ) {
    console.error(
      'Invalid MONGO_URI. It must start with "mongodb://" or "mongodb+srv://".'
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: "ecommerce",
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (error.message.toLowerCase().includes("bad auth")) {
      console.error("MongoDB authentication failed.");
    } else {
      console.error("MongoDB connection failed.");
    }

    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
