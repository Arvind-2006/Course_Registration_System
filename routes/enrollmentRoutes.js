const express = require("express");
const { enrollCourse, enrollJSONCourse, getMyCourses } = require("../controllers/enrollmentController");
const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/enroll/:courseId", isAuthenticated, enrollCourse);
router.post("/enroll-json", isAuthenticated, enrollJSONCourse);
router.get("/my-courses", isAuthenticated, getMyCourses);

module.exports = router;
