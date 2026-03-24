const express = require("express");
const { enrollCourse, getMyCourses } = require("../controllers/enrollmentController");
const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/enroll/:courseId", isAuthenticated, enrollCourse);
router.get("/my-courses", isAuthenticated, getMyCourses);

module.exports = router;
