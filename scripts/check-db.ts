import { connectDB } from "../lib/database/mongodb";

async function main() {
  try {
    const mongoose = await connectDB();
    const databaseName = mongoose.connection.db?.databaseName ?? "unknown";
    console.log(`MongoDB connected successfully. Database: ${databaseName}`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(
      "MongoDB connection check failed:",
      error instanceof Error ? error.message : error,
    );
    process.exit(1);
  }
}

void main();
