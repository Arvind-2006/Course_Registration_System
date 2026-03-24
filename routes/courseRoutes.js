const express = require("express");
const { getCourses, addCourse, updateCourse, deleteCourse } = require("../controllers/courseController");
const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getCourses);
router.post("/", isAuthenticated, isAdmin, addCourse);
router.put("/:id", isAuthenticated, isAdmin, updateCourse);
router.delete("/:id", isAuthenticated, isAdmin, deleteCourse);

module.exports = router;
