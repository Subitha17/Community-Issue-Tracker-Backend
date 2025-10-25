import express from "express";
import {
  createIssue,
  getIssues,
  updateIssue,
  deleteIssue,
} from "../controllers/issueController.js";

const router = express.Router();

// ✅ Create a new issue
router.post("/", createIssue);

// ✅ Get all issues
router.get("/", getIssues);

// ✅ Update an issue
router.put("/:id", updateIssue);

// ✅ Delete an issue
router.delete("/:id", deleteIssue);

export default router;
