const express = require("express");
const router = express.Router();
const { signup, login,myprofile } = require("../controllers/authController");
const authMiddleware=require("../middleware/authMiddleware")
router.use(express.json());
router.post("/signup", signup);
router.post("/login", login);
//Protected route
router.get('/myprofile',authMiddleware, myprofile);

module.exports = router;
