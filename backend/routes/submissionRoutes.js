const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const auth = require("../middlewares/auth");
const submissionController = require("../controllers/submissionController");

router.post(
  "/uploadZip",
  auth,
  upload.single("zip"),
  submissionController.uploadZip
);

router.post(
  "/:id/uploadPdf",
  auth,
  upload.single("pdf"),
  submissionController.uploadPdf
);

router.delete("/:id", auth, submissionController.deleteSubmission);

router.get("/", auth, submissionController.getMySubmissions);

module.exports = router;
