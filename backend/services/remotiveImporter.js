import axios from "axios";
import Job from "../models/Job.js";
import { isFresherJob } from "../utils/isFresherJob.js";

export const importJobs = async () => {
  try {
    console.log("Import Started...");

    const response = await axios.get(
      "https://remotive.com/api/remote-jobs"
    );

    // All jobs from API
    const jobs = response.data.jobs;

    console.log("Total Jobs:", jobs.length);

    // Keep only Fresher / Internship jobs
    const fresherJobs = jobs.filter(isFresherJob);

    console.log("Fresher Jobs:", fresherJobs.length);

    // Convert API job types to our schema values
    const jobTypeMap = {
      freelance: "Freelance",
      full_time: "Full-time",
      part_time: "Part-time",
      internship: "Internship",
      contract: "Contract",
      temporary: "Temporary",
    };

    // Format jobs according to our MongoDB schema
    const formattedJobs = fresherJobs.map((job) => ({
      title: job.title,
      company: job.company_name,
      location: job.candidate_required_location,
      jobType: jobTypeMap[job.job_type] || "Full-time",
      experience: "Not Specified",
      salary: job.salary || "Not Disclosed",
      applyLink: job.url,
      source: "Remotive",
      description: job.description,
      skills: job.tags || [],
    }));

    // Remove previous imported jobs (temporary during development)
    await Job.deleteMany({ source: "Remotive" });

    // Insert fresh jobs
    await Job.insertMany(formattedJobs);

    console.log(`${formattedJobs.length} jobs imported successfully.`);
  } catch (error) {
    console.log(error.message);
  }
};