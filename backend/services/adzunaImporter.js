import axios from "axios";
import Job from "../models/Job.js";
import { isFresherJob } from "../utils/isFresherJob.js";

export const importAdzunaJobs = async () => {
  try {
    console.log("Fetching Indian fresher jobs from Adzuna...");

    // Different search queries for fresher jobs
    const searchQueries = [
      "fresher",
      "internship",
      "graduate trainee",
      "entry level",
      "0-1 year",
    ];

    let allJobs = [];

    // Fetch jobs for every search query
    for (const query of searchQueries) {
      const response = await axios.get(
        "https://api.adzuna.com/v1/api/jobs/in/search/1",
        {
          params: {
            app_id: process.env.ADZUNA_APP_ID,
            app_key: process.env.ADZUNA_APP_KEY,
            results_per_page: 50,
            what: query,
          },
        }
      );

      const jobs = response.data.results || [];

      console.log(`${query}: ${jobs.length} jobs received`);

      allJobs.push(...jobs);
    }

    console.log(
      `Total jobs before duplicate removal: ${allJobs.length}`
    );

    // Remove duplicate jobs received from different API searches
    const uniqueJobs = [
      ...new Map(
        allJobs.map((job) => [String(job.id), job])
      ).values(),
    ];

    console.log(`Unique jobs received from API: ${uniqueJobs.length}`);

    // Only allow fresher, internship and maximum 1-year experience jobs
    const fresherJobs = uniqueJobs.filter(isFresherJob);

    console.log(`Jobs passed fresher filter: ${fresherJobs.length}`);

    // Convert Adzuna data into our Job model format
    const formattedJobs = fresherJobs.map((job) => ({
      externalId: String(job.id),

      title: job.title,

      company: job.company?.display_name || "Not Specified",

      location: job.location?.display_name || "India",

      jobType:
        job.contract_time === "full_time"
          ? "Full-time"
          : job.contract_time === "part_time"
          ? "Part-time"
          : "Full-time",

      experience: "Fresher / 0-1 Year",

      salary:
        job.salary_min && job.salary_max
          ? `₹${job.salary_min} - ₹${job.salary_max}`
          : "Not Disclosed",

      applyLink: job.redirect_url,

      source: "Adzuna",

      description: job.description || "",

      skills: [],
    }));

    // Get all external IDs from current API jobs
    const externalIds = formattedJobs.map(
      (job) => job.externalId
    );

    // Find which jobs already exist in MongoDB
    const existingJobs = await Job.find({
      externalId: {
        $in: externalIds,
      },
    }).select("externalId");

    // Store existing IDs inside a Set for fast checking
    const existingIds = new Set(
      existingJobs.map((job) => job.externalId)
    );

    // Keep only jobs that don't already exist
    const newJobs = formattedJobs.filter(
      (job) => !existingIds.has(job.externalId)
    );

    console.log(`Already existing jobs: ${existingJobs.length}`);
    console.log(`New jobs to insert: ${newJobs.length}`);

    // If no new jobs exist, stop here
    if (newJobs.length === 0) {
      console.log("No new jobs to import. All jobs already exist.");
      return;
    }

    // Insert only new jobs into MongoDB
    await Job.insertMany(newJobs);

    console.log(
      `${newJobs.length} new Indian fresher jobs imported successfully.`
    );
  } catch (error) {
    console.log("Adzuna Import Error:", error.message);

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Response:", error.response.data);
    }
  }
};