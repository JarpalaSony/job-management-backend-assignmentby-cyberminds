const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware"); // ✅ import
const jobRoutes = require("./routes/jobRoutes")
dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/uploads", express.static("uploads"));
app.use(cors({origin:"*"}));
app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
