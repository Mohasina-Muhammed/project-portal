const Submission = require("../models/Submission");
const fs = require("fs");
const path = require("path");

/* Upload ZIP = create project */
exports.uploadZip = async (req, res) => {
  try {
    const { projectName, deadline } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "ZIP file required" });
    }

    if (!deadline) {
      return res.status(400).json({ message: "Deadline required" });
    }
    const submission = await Submission.create({
      user: req.user.userId,
      projectName: req.file.originalname.replace(".zip", ""),
      zipFile: req.file.filename,
      deadline: new Date(deadline)
    });
    if (new Date() > submission.deadline) {
        return res.status(403).json({ message: "Deadline passed" });
    }
   res.status(201).json(submission);
  } catch (err) {
    res.status(500).json({ message: "ZIP upload failed" });
  }
};

/* Upload PDF = attach documentation */
exports.uploadPdf = async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { pdfFile: req.file.filename },
      { new: true }
    );

    res.json(submission);
  } catch (err) {
    res.status(500).json({ message: "PDF upload failed" });
  }
};

/* List user projects */
exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ user: req.user.userId })
    .sort({ createdAt: -1 });

  res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: "Failed to retrieve submissions" });
  }
};

// Delete a submission along with its files
exports.deleteSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Delete ZIP file
    const zipPath = path.join(__dirname, "..", "uploads", "zips", submission.zipFile);
    if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

    // Delete PDF file if exists
    if (submission.pdfFile) {
      const pdfPath = path.join(__dirname, "..", "uploads", "pdfs", submission.pdfFile);
      if (fs.existsSync(pdfPath)) fs.unlinkSync(pdfPath);
    }

    await submission.deleteOne();

    res.json({ message: "Project deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};
