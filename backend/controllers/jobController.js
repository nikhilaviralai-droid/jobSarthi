import Job from "../models/Job.js";
import mongoose from "mongoose";
import { refreshJobs } from "../services/jobRefreshService.js";

export const getAllJobs = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      location,
      jobType,
    } = req.query;

    const filter = {};

    // Search by job title or company
    if (search) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          company: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Filter by location
    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    // Filter by job type
    if (jobType) {
      filter.jobType = jobType;
    }

    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const totalJobs = await Job.countDocuments(filter);

    res.status(200).json({
      success: true,
      totalJobs,
      currentPage: Number(page),
      totalPages: Math.ceil(totalJobs / Number(limit)),
      jobs,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      experience,
      salary,
      applyLink,
      source,
      description,
      skills,
    } = req.body;

    if (!title || !company || !applyLink || !source) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing",
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      jobType,
      experience,
      salary,
      applyLink,
      source,
      description,
      skills,
    });

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const searchJobs = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const jobs = await Job.find({
      $or: [
        {
          title: {
            $regex: q,
            $options: "i",
          },
        },
        {
          company: {
            $regex: q,
            $options: "i",
          },
        },
        {
          skills: {
            $regex: q,
            $options: "i",
          },
        },
      ],
    });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const filterJobs = async (req, res) => {
  try {
    const { location, jobType, experience } = req.query;

    const filter = {};

    if (location) {
      filter.location = location;
    }

    if (jobType) {
      filter.jobType = jobType;
    }

    if (experience) {
      filter.experience = experience;
    }

    const jobs = await Job.find(filter);

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedJob = await Job.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job: updatedJob,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};
export const deleteJob = async (req, res) => {
  try {

    const { id } = req.params;

    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};
export const refreshJobsController = async (req, res) => {
  try {
    const result = await refreshJobs();

    res.status(200).json({
      success: true,
      message: result.message,
      deletedJobs: result.deletedJobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to refresh jobs",
      error: error.message,
    });
  }
};