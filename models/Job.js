const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    companyName: { type: String, required: true },
    companyLogo: { type: String, default: "" },
    location: { type: String, required: true },
    jobType: { type: String, enum: ["fulltime", "parttime", "internship", "contract"], required: true },
    minSalary: { type: Number, required: true },
    maxSalary: { type: Number, required: true },
    applicationDeadline: { type: Date, required: true },
    jobDescription: { type: String, required: true },
    recruiterEmail: { 
      type: String, 
      required: true, 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
