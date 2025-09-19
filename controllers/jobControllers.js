const Job = require("../models/Job");

// Create a new job
exports.createJob = async (req, res) => {
  try {
    const {
      title,
      companyName,
      location,
      jobType,
      minSalary,
      maxSalary,
      applicationDeadline,
      jobDescription,
      recruiterEmail,
    } = req.body;

    if (!title || !companyName || !location || !jobType || !minSalary || !maxSalary || !applicationDeadline || !jobDescription || !recruiterEmail) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const job = new Job({
      title,
      companyName,
      companyLogo:req.file?`/uploads/${req.file.filename}`:"",
      location,
      jobType,
      minSalary,
      maxSalary,
      applicationDeadline,
      jobDescription,
      recruiterEmail
    });

    await job.save();
    res.status(201).json({ message: "Job created successfully", job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error while creating job" });
  }
};

// Get all jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error while fetching jobs" });
  }
};

// Get a single job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.status(200).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error while fetching job" });
  }
};

// Update a job by ID
exports.updateJob = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      updateData.companyLogo = `/uploads/${req.file.filename}`; // ✅ add new logo if uploaded
    }

    const job = await Job.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!job) return res.status(404).json({ error: "Job not found" });

    res.status(200).json({ message: "Job updated successfully", job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error while updating job" });
  }
};


// Delete a job by ID
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error while deleting job" });
  }
};
