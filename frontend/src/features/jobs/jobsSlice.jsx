import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async ({
    page = 1,
    limit = 10,
    search = "",
    location = "",
    jobType = "",
  } = {}) => {
    const params = new URLSearchParams({
      page,
      limit,
    });

    if (search) {
      params.set("search", search);
    }

    if (location) {
      params.set("location", location);
    }

    if (jobType) {
      params.set("jobType", jobType);
    }

    const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/jobs?${params.toString()}`
);

    if (!response.ok) {
      throw new Error("Failed to fetch jobs");
    }

    return await response.json();
  }
);

const jobsSlice = createSlice({
  name: "jobs",

  initialState: {
    jobs: [],
    loading: false,
    error: null,
    totalJobs: 0,
    currentPage: 1,
    totalPages: 1,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload.jobs;
        state.totalJobs = action.payload.totalJobs;
        state.currentPage = action.payload.currentPage;
        state.totalPages = action.payload.totalPages;
      })

      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default jobsSlice.reducer;