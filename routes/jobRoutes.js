const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobControllers");
const multer = require("multer");

// ✅ Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });
router.post("/", upload.single("companyLogo"), jobController.createJob);
router.get("/", jobController.getJobs);
router.get("/:id", jobController.getJobById);
router.put("/:id", upload.single("companyLogo"), jobController.updateJob);
router.delete("/:id", jobController.deleteJob);

module.exports = router;
