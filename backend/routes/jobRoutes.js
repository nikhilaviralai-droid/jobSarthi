import express from "express";
import { getAllJobs,createJob,getJobById, searchJobs,filterJobs,updateJob,deleteJob,refreshJobsController} from "../controllers/jobController.js";
// import { protect } from "../middleware/authMiddleware.js";
import cronAuth from "../middleware/cronAuth.js";
const router = express.Router();

router.get("/", getAllJobs);
router.post("/", createJob);
router.get("/search", searchJobs);
router.get("/filter", filterJobs);
router.post("/refresh", cronAuth, refreshJobsController);
router.get("/:id", getJobById);
router.put("/:id",updateJob);
router.delete("/:id", deleteJob);


export default router;