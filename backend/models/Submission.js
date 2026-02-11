const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    projectName: {
      type: String,
      required: true
    },
    zipFile: {
      type: String,
      required: true
    },
    pdfFile: {
      type: String
    },
    deadline: {
      type: Date,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);
