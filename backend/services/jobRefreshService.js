import Job from "../models/Job.js";
import { importAdzunaJobs } from "./adzunaImporter.js";

export const refreshJobs = async () => {
  try {
    // Delete jobs older than 10 days
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

    const deleteResult = await Job.deleteMany({
      importedAt: { $lt: tenDaysAgo },
    });

    console.log(`Deleted ${deleteResult.deletedCount} old jobs`);

    // Import fresh jobs
    await importAdzunaJobs();

    return {
      success: true,
      deletedJobs: deleteResult.deletedCount,
      message: "Jobs refreshed successfully",
    };
  } catch (error) {
    console.error("Refresh failed:", error);
    throw error;
  }
};