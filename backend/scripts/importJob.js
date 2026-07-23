import dotenv from "dotenv";
import connectDB from "../config/db.js";
import { importAdzunaJobs } from "../services/adzunaImporter.js";

dotenv.config();

const run = async () => {
  try {
    await connectDB();

    await importAdzunaJobs();

    process.exit(0);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

run();