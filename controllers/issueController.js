import Issue from "../models/Issue.js";

// Create a new issue
export const createIssue = async (req, res) => {
  try {
    const issue = new Issue(req.body);
    const savedIssue = await issue.save();
    res.status(201).json(savedIssue);
  } catch (error) {
    console.error("❌ Error creating issue:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all issues
export const getIssues = async (req, res) => {
  try {
    const issues = await Issue.find();
    res.status(200).json(issues);
  } catch (error) {
    console.error("❌ Error fetching issues:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// Update an issue
export const updateIssue = async (req, res) => {
  try {
    console.log("✏️ Updating issue:", req.params.id, req.body);
    const updatedIssue = await Issue.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedIssue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    res.status(200).json(updatedIssue);
  } catch (error) {
    console.error("❌ Error updating issue:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete an issue
export const deleteIssue = async (req, res) => {
  try {
    console.log("🗑️ Deleting issue:", req.params.id);
    const deletedIssue = await Issue.findByIdAndDelete(req.params.id);

    if (!deletedIssue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    res.status(200).json({ message: "Issue deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting issue:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
